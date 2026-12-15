import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FAQ } from '@/components/site/FAQ';
import { TreatmentPillars } from '@/components/site/TreatmentPillars';
import { ProfessionalPhoto } from '@/components/site/ProfessionalPhoto';
import { photographs } from '@/config/photographs';

afterEach(cleanup);
describe('Expansion rules', () => {
  it('FAQ starts closed and permits multiple open answers', () => {
    render(<FAQ />);
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => expect(button).toHaveAttribute('aria-expanded', 'false'));
    const first = buttons[0]; const second = buttons[1];
    if (!first || !second) throw new Error('Questions missing');
    fireEvent.click(first); fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(first); expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });
  it('Pillars start with only the first expanded and permit multiple open items', () => {
    render(<TreatmentPillars />);
    const buttons = screen.getAllByRole('button');
    const first = buttons[0]; const second = buttons[1];
    if (!first || !second) throw new Error('Pillars missing');
    expect(first).toHaveAttribute('aria-expanded', 'true');
    buttons.slice(1).forEach(button => expect(button).toHaveAttribute('aria-expanded', 'false'));
    fireEvent.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'true');
  });
});
it('omits absent photographs instead of showing blank slots', () => {
  const { container } = render(<ProfessionalPhoto photo={{ ...photographs.hero, src: null }} />);
  expect(container).toBeEmptyDOMElement();
});
