export interface Company {
    department: string;
    name:       string;
    title:      string;
    address:    Address;
}

export interface Address {
    address:     string;
    city:        string;
    state:       string;
    stateCode:   string;
    postalCode:  string;
    country:     string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export interface User {
    id:        number;
    firstName: string;
    lastName:  string;
    age:       number;
    gender:    string;
    email:     string;
    phone:     string;
    username:  string;
    role:      string;
}