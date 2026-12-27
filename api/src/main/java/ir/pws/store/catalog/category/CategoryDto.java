package ir.pws.store.catalog.category;

public record CategoryDto(
        long id,
        Long parentId,
        String nameFa,
        String nameEn,
        String slug,
        String imageUrl,
        int sortOrder,
        boolean active,
        String seoTitle,
        String seoDescription,
        String seoH1,
        String seoContentFa) {

    static CategoryDto from(Category c, String mediaBaseUrl) {
        String imageUrl = c.getImagePath() == null ? null : mediaBaseUrl + "/" + c.getImagePath();
        return new CategoryDto(
                c.getId(),
                c.getParentId(),
                c.getNameFa(),
                c.getNameEn(),
                c.getSlug(),
                imageUrl,
                c.getSortOrder(),
                c.isActive(),
                c.getSeoTitle(),
                c.getSeoDescription(),
                c.getSeoH1(),
                c.getSeoContentFa());
    }
}
