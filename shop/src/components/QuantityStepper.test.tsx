import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { QuantityStepper } from './QuantityStepper';

describe('QuantityStepper', () => {
  it('renders current quantity in Persian digits and handles increment/decrement', () => {
    const onChange = vi.fn();
    render(<QuantityStepper value={2} max={10} onChange={onChange} />);

    expect(screen.getByText('۲')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /افزایش تعداد/i }));
    expect(onChange).toHaveBeenCalledWith(3);

    fireEvent.click(screen.getByRole('button', { name: /کاهش تعداد/i }));
    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('disables increment at max and decrement at min when allowRemove is false', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <QuantityStepper value={1} min={1} max={5} onChange={onChange} />
    );

    expect(screen.getByRole('button', { name: /کاهش تعداد/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /افزایش تعداد/i })).not.toBeDisabled();

    rerender(<QuantityStepper value={5} min={1} max={5} onChange={onChange} />);
    expect(screen.getByRole('button', { name: /افزایش تعداد/i })).toBeDisabled();
  });

  it('renders remove button at quantity 1 when allowRemove is true and calls onRemove', () => {
    const onChange = vi.fn();
    const onRemove = vi.fn();
    render(
      <QuantityStepper
        value={1}
        allowRemove
        onChange={onChange}
        onRemove={onRemove}
      />
    );

    const removeBtn = screen.getByRole('button', { name: /حذف محصول/i });
    expect(removeBtn).not.toBeDisabled();
    fireEvent.click(removeBtn);
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('allows clicking quantity number and entering English or Persian digits via keyboard', () => {
    const onChange = vi.fn();
    render(
      <QuantityStepper
        value={2}
        max={50}
        onChange={onChange}
        displayTestId="quantity-display"
      />
    );

    const displayBtn = screen.getByTestId('quantity-display');
    fireEvent.click(displayBtn);

    const input = screen.getByRole('textbox', { name: /تعداد/i });
    expect(input).toBeInTheDocument();

    // Type English digits and press Enter
    fireEvent.change(input, { target: { value: '12' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onChange).toHaveBeenCalledWith(12);
    expect(screen.queryByRole('textbox', { name: /تعداد/i })).not.toBeInTheDocument();

    // Click again, type Persian digits, and blur
    fireEvent.click(screen.getByTestId('quantity-display'));
    const input2 = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input2, { target: { value: '۷' } });
    fireEvent.blur(input2);

    expect(onChange).toHaveBeenCalledWith(7);
  });

  it('clamps typed quantity to maxStock', () => {
    const onChange = vi.fn();
    render(<QuantityStepper value={1} max={8} onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input, { target: { value: '99' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onChange).toHaveBeenCalledWith(8);
  });

  it('calls onRemove when typing 0 with allowRemove, and clamps to min without allowRemove', () => {
    const onChange = vi.fn();
    const onRemove = vi.fn();

    const { rerender } = render(
      <QuantityStepper value={3} allowRemove onChange={onChange} onRemove={onRemove} />
    );

    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input, { target: { value: '0' } });
    fireEvent.keyDown(input, { key: 'Enter' });

    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();

    // Without allowRemove
    rerender(<QuantityStepper value={3} min={1} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input2 = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input2, { target: { value: '۰' } });
    fireEvent.keyDown(input2, { key: 'Enter' });

    expect(onChange).toHaveBeenCalledWith(1);
  });

  it('reverts without calling onChange when input is cleared or Escape is pressed', () => {
    const onChange = vi.fn();
    const onRemove = vi.fn();
    render(
      <QuantityStepper value={4} allowRemove onChange={onChange} onRemove={onRemove} />
    );

    // Clear input and blur
    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);

    expect(onChange).not.toHaveBeenCalled();
    expect(onRemove).not.toHaveBeenCalled();

    // Change input then press Escape
    fireEvent.click(screen.getByRole('button', { name: /تغییر تعداد با کیبورد/i }));
    const input2 = screen.getByRole('textbox', { name: /تعداد/i });
    fireEvent.change(input2, { target: { value: '9' } });
    fireEvent.keyDown(input2, { key: 'Escape' });

    expect(onChange).not.toHaveBeenCalled();
    expect(onRemove).not.toHaveBeenCalled();
    expect(screen.queryByRole('textbox', { name: /تعداد/i })).not.toBeInTheDocument();
  });
});
