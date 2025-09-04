export interface User{
    id: number;
    name: string;
    username: string; 
    email: string;
    phone: string;
    address?: AddressDto;
    company?: CompanyDto;
    website?: string;
}

export interface AddressDto{
    city: string;
    street: string;
    suite: string;
    zipcode: string;
    geo?: GeoDto;
}

export interface GeoDto{
    lat: string;
    lng: string;
}

export interface CompanyDto{
    name: string;
    catchPhrase: string;
    bs: string;
}