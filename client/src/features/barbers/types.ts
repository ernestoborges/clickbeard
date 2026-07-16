export type Specialty = {
  id: string;
  name: string;
};

export type Barber = {
  id: string;
  name: string;
  age: number;
  hireDate: string;
  specialties?: Specialty[];
};

export type CreateBarberPayload = {
  name: string;
  age: number;
  hireDate: string;
};

export type UpdateBarberPayload = {
  id: string;
  name: string;
  age: number;
  hireDate: string;
  specialtyIds: string[];
};

export type CreateSpecialtyPayload = {
  name: string;
};

export type DeleteSpecialtyPayload = {
  id: string;
};

export type UpdateSpecialtyPayload = {
  id: string;
  name: string;
};
