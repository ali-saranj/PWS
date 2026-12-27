package ir.pws.store.catalog.category;

import ir.pws.store.audit.AuditService;
import ir.pws.store.catalog.image.ImageProcessor;
import ir.pws.store.catalog.image.MediaStorage;
import ir.pws.store.catalog.image.MediaTransactions;
import ir.pws.store.catalog.image.ProcessedImage;
import ir.pws.store.catalog.product.ProductRepository;
import ir.pws.store.common.error.ApiException;
import ir.pws.store.common.error.ErrorCode;
import ir.pws.store.common.text.Slugs;
import ir.pws.store.config.AppProperties;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CategoryService {

    private static final String ENTITY = "CATEGORY";

    private final CategoryRepository categories;
    private final AuditService audit;
    private final ProductRepository products;
    private final ImageProcessor imageProcessor;
    private final MediaStorage storage;
    private final String mediaBaseUrl;

    public CategoryService(
            CategoryRepository categories,
            AuditService audit,
            ProductRepository products,
            ImageProcessor imageProcessor,
            MediaStorage storage,
            AppProperties props) {
        this.categories = categories;
        this.audit = audit;
        this.products = products;
        this.imageProcessor = imageProcessor;
        this.storage = storage;
        this.mediaBaseUrl = props.media() == null ? "/media" : props.media().baseUrl();
    }

    @Transactional(readOnly = true)
    public List<CategoryDto> list() {
        return categories.findAll(Sort.by("sortOrder", "id")).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public CategoryDto create(CategoryRequest req) {
        String nameFa = req.nameFa().trim();
        String slug = checkSlug(req.slug(), null);
        requireParent(req.parentId());
        Category category = new Category(req.parentId(), nameFa, trimToNull(req.nameEn()), slug, req.sortOrder(), req.active());
        category.updateSeo(
                trimToNull(req.seoTitle()),
                trimToNull(req.seoDescription()),
                trimToNull(req.seoH1()),
                trimToNull(req.seoContentFa()));
        Category saved = categories.saveAndFlush(category);
        CategoryDto dto = toDto(saved);
        audit.record("CATEGORY_CREATE", ENTITY, saved.getId(), null, dto);
        return dto;
    }

    @Transactional
    public CategoryDto update(long id, CategoryRequest req) {
        Category category = find(id);
        String nameFa = req.nameFa().trim();
        String slug = checkSlug(req.slug(), id);
        requireParent(req.parentId());
        requireNoCycle(id, req.parentId());
        CategoryDto before = toDto(category);
        category.update(req.parentId(), nameFa, trimToNull(req.nameEn()), slug, req.sortOrder(), req.active());
        category.updateSeo(
                trimToNull(req.seoTitle()),
                trimToNull(req.seoDescription()),
                trimToNull(req.seoH1()),
                trimToNull(req.seoContentFa()));
        categories.saveAndFlush(category);
        CategoryDto after = toDto(category);
        audit.record("CATEGORY_UPDATE", ENTITY, id, before, after);
        return after;
    }

    @Transactional
    public CategoryDto uploadImage(long id, byte[] bytes) {
        Category category = find(id);
        ProcessedImage processed = imageProcessor.process(bytes);
        CategoryDto before = toDto(category);
        String previous = category.getImagePath();
        String path = "categories/" + id + "/" + UUID.randomUUID() + "-400.webp";
        MediaTransactions.saveFiles(storage, Map.of(path, processed.thumb()));
        category.setImagePath(path);
        categories.saveAndFlush(category);
        if (previous != null) {
            MediaTransactions.deleteFilesAfterCommit(storage, List.of(previous));
        }
        CategoryDto after = toDto(category);
        audit.record("CATEGORY_IMAGE_UPLOAD", ENTITY, id, before, after);
        return after;
    }

    @Transactional
    public CategoryDto deleteImage(long id) {
        Category category = find(id);
        String previous = category.getImagePath();
        if (previous == null) {
            return toDto(category);
        }
        CategoryDto before = toDto(category);
        category.setImagePath(null);
        categories.saveAndFlush(category);
        MediaTransactions.deleteFilesAfterCommit(storage, List.of(previous));
        CategoryDto after = toDto(category);
        audit.record("CATEGORY_IMAGE_DELETE", ENTITY, id, before, after);
        return after;
    }

    @Transactional
    public void delete(long id) {
        Category category = find(id);
        assertDeletable(id);
        CategoryDto before = toDto(category);
        String previous = category.getImagePath();
        categories.delete(category);
        categories.flush();
        audit.record("CATEGORY_DELETE", ENTITY, id, before, null);
        if (previous != null) {
            MediaTransactions.deleteFilesAfterCommit(storage, List.of(previous));
        }
    }

    /** Throws RESOURCE_IN_USE when the category cannot be removed. */
    public void assertDeletable(long id) {
        if (categories.existsByParentId(id) || products.existsByCategoryId(id)) {
            throw new ApiException(ErrorCode.RESOURCE_IN_USE);
        }
    }

    private Category find(long id) {
        return categories.findById(id).orElseThrow(() -> new ApiException(ErrorCode.NOT_FOUND));
    }

    private CategoryDto toDto(Category category) {
        return CategoryDto.from(category, mediaBaseUrl);
    }

    private String checkSlug(String raw, Long selfId) {
        String slug = raw.trim();
        if (!Slugs.isValid(slug)) {
            throw ApiException.field("slug", "SLUG_INVALID");
        }
        boolean taken = selfId == null
                ? categories.existsBySlug(slug)
                : categories.existsBySlugAndIdNot(slug, selfId);
        if (taken) {
            throw ApiException.field("slug", "DUPLICATE");
        }
        return slug;
    }

    private void requireParent(Long parentId) {
        if (parentId != null && !categories.existsById(parentId)) {
            throw new ApiException(ErrorCode.NOT_FOUND);
        }
    }

    /** Walks up the proposed parent chain; reaching {@code id} means the parent is the category or a descendant. */
    private void requireNoCycle(long id, Long parentId) {
        if (parentId == null) {
            return;
        }
        Map<Long, Long> parentOf = categories.findAll().stream()
                .collect(Collectors.toMap(Category::getId, c -> c.getParentId() == null ? -1L : c.getParentId(),
                        (a, b) -> a));
        long current = parentId;
        for (int steps = 0; current != -1L && steps <= parentOf.size(); steps++) {
            if (current == id) {
                throw ApiException.field("parentId", "CATEGORY_CYCLE");
            }
            current = parentOf.getOrDefault(current, -1L);
        }
    }

    private static String trimToNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
