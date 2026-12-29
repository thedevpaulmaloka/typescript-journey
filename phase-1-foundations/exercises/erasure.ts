import { parseUser, type User } from "./parse-user.ts";

export function describeUser(user: User): string {
  return `${user.name} is ${String(user.age)}`;
}

const input: unknown = JSON.parse('{"name": "Paul"}');
const user = parseUser(input);
console.log(user === null ? "Invalid user data" : describeUser(user));
