
import { test, expect } from '@playwright/test';

const API_URL = 'https://jsonplaceholder.typicode.com';

test.describe('JSONPlaceholder API tests', () => {

  test('GET - retrieve all posts', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts`);

    expect(response.status()).toBe(200);

    const posts = await response.json();

    expect(Array.isArray(posts)).toBe(true);
    expect(posts.length).toBe(100);
  });

  test('GET - retrieve a single post', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const post = await response.json();

    expect(post.id).toBe(1);
    expect(post.title).toBeTruthy();
    expect(post.body).toBeTruthy();
  });

  test('GET - retrieve a non-existing post', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/9999`);

    expect(response.status()).toBe(404);
  });

  test('POST - create a new post', async ({ request }) => {
    const newPost = {
      title: 'Playwright API Testing',
      body: 'Testing POST requests with Playwright',
      userId: 1
    };

    const response = await request.post(`${API_URL}/posts`, {
      data: newPost
    });

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe(newPost.title);
    expect(responseBody.body).toBe(newPost.body);
    expect(responseBody.userId).toBe(newPost.userId);
    expect(responseBody.id).toBeTruthy();
  });

  test('PUT - update an existing post', async ({ request }) => {
    const updatedPost = {
      id: 1,
      title: 'Updated Playwright Test',
      body: 'Updated post content',
      userId: 1
    };

    const response = await request.put(`${API_URL}/posts/1`, {
      data: updatedPost
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.title).toBe(updatedPost.title);
    expect(responseBody.body).toBe(updatedPost.body);
  });

  test('DELETE - delete an existing post', async ({ request }) => {
    const response = await request.delete(`${API_URL}/posts/1`);

    expect(response.status()).toBe(200);
  });

});
