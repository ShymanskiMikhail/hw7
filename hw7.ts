function generateUserPayload(name: string, age: number, isPremium: boolean): string {
  return `User: ${name}, Age: ${age}, Premium: ${isPremium}`;
}

console.log('=== Задача 1 ===');
console.log(generateUserPayload('Alice', 30, true));

interface UserData {
  id: number;
  email: string;
  tags: string[];
}

interface ApiResponse {
  status: string;
  data: UserData;
}

const mockResponse: ApiResponse = {
  status: 'success',
  data: {
    id: 101,
    email: 'test@qa.com',
    tags: ['e2e', 'smoke']
  }
};

console.log('\nЗадача 2');
console.log(mockResponse);

type Environment = 'local' | 'stage' | 'prod';

function setApiUrl(env: Environment): string {
  switch (env) {
    case 'local':
      return 'http://localhost:3000';
    case 'stage':
      return 'https://stage.api.com';
    case 'prod':
      return 'https://prod.api.com';
  }
}

console.log('\nЗадача 3');
console.log(setApiUrl('stage'));

async function fetchUser(): Promise<UserData> {
  return { id: 1, email: 'ts@cool.com', tags: ['api'] };
}

console.log('\nЗадача 4');
const user = await fetchUser();
console.log(user);

interface BaseResponse {
  timestamp: number;
  error?: string;
}

interface LoginResponse extends BaseResponse {
  token: string;
}

const loginResponse: LoginResponse = {
  timestamp: Date.now(),
  token: 'abc123'
};

console.log('\nЗадание со звёздочкой');
console.log(loginResponse);

export {};