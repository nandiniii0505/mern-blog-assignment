import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';
import * as postsApi from '../api/posts';

function renderApp(initialRoute = '/') {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe('MERN Blog Frontend', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders loading indicator and then displays fetched blog posts on homepage', async () => {
    vi.spyOn(postsApi, 'fetchPosts').mockResolvedValue([
      {
        _id: '6749a0000000000000000001',
        title: 'Understanding MongoDB Schemas',
        content: 'Mongoose schemas enforce clean structure for MongoDB documents.',
        author: 'Nandini Mishra',
        createdAt: '2026-11-29T10:00:00.000Z',
        updatedAt: '2026-11-29T10:00:00.000Z',
      },
    ]);

    renderApp('/');

    expect(screen.getByRole('status')).toBeInTheDocument();

    await waitFor(() => {
      expect(
        screen.getByText('Understanding MongoDB Schemas')
      ).toBeInTheDocument();
    });
    expect(screen.getByText('Nandini Mishra')).toBeInTheDocument();
  });

  it('displays an error banner when fetching posts fails', async () => {
    vi.spyOn(postsApi, 'fetchPosts').mockRejectedValue(
      new Error('Unable to reach the server.')
    );

    renderApp('/');

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Unable to load blog posts'
      );
    });
  });

  it('validates required inputs on the create blog post page', () => {
    renderApp('/posts/new');

    fireEvent.click(screen.getByRole('button', { name: 'Publish Post' }));

    expect(
      screen.getByText('Title must be at least 3 characters.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Author name must be at least 2 characters.')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Content must be at least 10 characters.')
    ).toBeInTheDocument();
  });
});
