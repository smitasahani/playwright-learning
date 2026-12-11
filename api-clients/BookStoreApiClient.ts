import { APIRequestContext, expect } from '@playwright/test';
import { request } from 'https';

export class BookStoreApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async createUser(userName: string, password: string) {
    const response = await this.request.post('/Account/v1/User', 
        {      
          data: { userName, password }
        }
    );
    expect(response.status()).toBe(201);
    return (await response.json()) as { userID: string; username: string };
  }

async generateToken(userName: string, password: string) {
    const response = await this.request.post('/Account/v1/GenerateToken', {
      data: { userName, password },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('Success');
    return body.token as string;
  }

  async deleteUser(userId: string, token: string) {
    const response = await this.request.delete(`/Account/v1/User/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
    });
    expect([200, 204]).toContain(response.status());

  }
}

