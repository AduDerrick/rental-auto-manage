import type { Client, Vehicle, Rental, Contract } from '../types';

export type DbClient = {
  id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  birth_place: string;
  address: string;
  license_number: string;
  license_date: string;
  email: string | null;
  phone: string | null;
};

export type DbVehicle = {
  id: string;
  brand: string;
  model: string;
  registration: string;
  status: 'available' | 'occupied' | 'maintenance';
  image: string | null;
  year: number | null;
  color: string | null;
  mileage: number | null;
  price: number | null;
  transmission: 'manual' | 'automatic' | null;
  deposit: number | null;
};

export type DbRental = {
  id: string;
  client_id: string;
  vehicle_id: string;
  start_date: string;
  end_date: string;
  deposit: number;
  deposit_status: 'paid' | 'pending' | 'none';
  status: 'active' | 'passed' | 'pending' | 'returned';
  total_price: number | null;
  is_returned: boolean | null;
  comment: string | null;
};

export type DbContract = {
  id: string;
  rental_id: string;
  client_id: string;
  status: 'signed' | 'pending';
  signed_date: string | null;
};

export function dbClientToClient(row: DbClient): Client {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    dateOfBirth: row.date_of_birth,
    birthPlace: row.birth_place,
    address: row.address,
    licenseNumber: row.license_number,
    licenseDate: row.license_date,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined
  };
}

export function clientToDb(client: Partial<Client>): Partial<DbClient> {
  const out: Partial<DbClient> = {};
  if (client.firstName !== undefined) out.first_name = client.firstName;
  if (client.lastName !== undefined) out.last_name = client.lastName;
  if (client.dateOfBirth !== undefined) out.date_of_birth = client.dateOfBirth;
  if (client.birthPlace !== undefined) out.birth_place = client.birthPlace;
  if (client.address !== undefined) out.address = client.address;
  if (client.licenseNumber !== undefined) out.license_number = client.licenseNumber;
  if (client.licenseDate !== undefined) out.license_date = client.licenseDate;
  if (client.email !== undefined) out.email = client.email || null;
  if (client.phone !== undefined) out.phone = client.phone || null;
  return out;
}

export function dbVehicleToVehicle(row: DbVehicle): Vehicle {
  return {
    id: row.id,
    brand: row.brand,
    model: row.model,
    registration: row.registration,
    status: row.status,
    image: row.image ?? undefined,
    year: row.year ?? undefined,
    color: row.color ?? undefined,
    mileage: row.mileage ?? undefined,
    price: row.price ?? undefined,
    transmission: row.transmission ?? undefined,
    deposit: row.deposit ?? undefined
  };
}

export function vehicleToDb(vehicle: Partial<Vehicle>): Partial<DbVehicle> {
  const out: Partial<DbVehicle> = {};
  if (vehicle.brand !== undefined) out.brand = vehicle.brand;
  if (vehicle.model !== undefined) out.model = vehicle.model;
  if (vehicle.registration !== undefined) out.registration = vehicle.registration;
  if (vehicle.status !== undefined) out.status = vehicle.status;
  if (vehicle.image !== undefined) out.image = vehicle.image || null;
  if (vehicle.year !== undefined) out.year = vehicle.year ?? null;
  if (vehicle.color !== undefined) out.color = vehicle.color || null;
  if (vehicle.mileage !== undefined) out.mileage = vehicle.mileage ?? null;
  if (vehicle.price !== undefined) out.price = vehicle.price ?? null;
  if (vehicle.transmission !== undefined) out.transmission = vehicle.transmission ?? null;
  if (vehicle.deposit !== undefined) out.deposit = vehicle.deposit ?? null;
  return out;
}

export function dbRentalToRental(row: DbRental, client?: Client, vehicle?: Vehicle): Rental {
  return {
    id: row.id,
    clientId: row.client_id,
    vehicleId: row.vehicle_id,
    startDate: row.start_date,
    endDate: row.end_date,
    deposit: Number(row.deposit),
    depositStatus: row.deposit_status,
    status: row.status,
    totalPrice: row.total_price != null ? Number(row.total_price) : undefined,
    isReturned: row.is_returned ?? undefined,
    comment: row.comment ?? undefined,
    client,
    vehicle
  };
}

export function rentalToDb(rental: Partial<Rental>): Partial<DbRental> {
  const out: Partial<DbRental> = {};
  if (rental.clientId !== undefined) out.client_id = rental.clientId;
  if (rental.vehicleId !== undefined) out.vehicle_id = rental.vehicleId;
  if (rental.startDate !== undefined) out.start_date = rental.startDate;
  if (rental.endDate !== undefined) out.end_date = rental.endDate;
  if (rental.deposit !== undefined) out.deposit = rental.deposit;
  if (rental.depositStatus !== undefined) out.deposit_status = rental.depositStatus;
  if (rental.status !== undefined) out.status = rental.status;
  if (rental.totalPrice !== undefined) out.total_price = rental.totalPrice;
  if (rental.isReturned !== undefined) out.is_returned = rental.isReturned;
  if (rental.comment !== undefined) out.comment = rental.comment || null;
  return out;
}

export function dbContractToContract(row: DbContract, rental?: Rental, client?: Client): Contract {
  return {
    id: row.id,
    rentalId: row.rental_id,
    clientId: row.client_id,
    status: row.status,
    signedDate: row.signed_date ?? undefined,
    rental,
    client
  };
}

export function contractToDb(contract: Partial<Contract>): Partial<DbContract> {
  const out: Partial<DbContract> = {};
  if (contract.rentalId !== undefined) out.rental_id = contract.rentalId;
  if (contract.clientId !== undefined) out.client_id = contract.clientId;
  if (contract.status !== undefined) out.status = contract.status;
  if (contract.signedDate !== undefined) out.signed_date = contract.signedDate || null;
  return out;
}
