import { render, screen } from '@testing-library/react';
import TaskCard from './TaskCard';

describe('TaskCard', () => {
  it('renders the task title and a Completar button', () => {
    render(<TaskCard title="Aprender Next.js con IA" />);

    expect(screen.getByText('Aprender Next.js con IA')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Completar/i })).toBeInTheDocument();
  });
});
