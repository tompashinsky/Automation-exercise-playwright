import { APIRequestContext, APIResponse } from '@playwright/test';
import { UserData } from '../utils/dataGenerator';

export class UserApi {
  readonly request: APIRequestContext;

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // Create a new user account directly via API (fast setup)
  async createUser(user: UserData): Promise<APIResponse> {
    return await this.request.post('/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mr',
        birth_date: '10',
        birth_month: 'May',
        birth_year: '1995',
        firstname: user.firstName,
        lastname: user.lastName,
        company: 'Tech Corp',
        address1: user.address,
        address2: '',
        country: user.country,
        zipcode: user.zipcode,
        state: user.state,
        city: user.city,
        mobile_number: user.mobileNumber,
      },
    });
  }

  // Delete an existing user account via API (clean teardown)
  async deleteUser(email: string, password: string): Promise<APIResponse> {
    return await this.request.delete('/api/deleteAccount', {
      form: {
        email: email,
        password: password,
      },
    });
  }
}
