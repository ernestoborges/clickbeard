export type Schedule = {
  id: string;
  date: string;
  user: {
    name: string;
    email: string;
  };
  barber: {
    name: string;
    specialties: {
      name: string;
    }[];
  };
  selectedSpecialty: string;
};
