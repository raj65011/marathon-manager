export interface CreateApplicationDto {
  eventId: string;

  fullName: string;

  email: string;

  mobile: string;

  gender?: string;

  dateOfBirth?: Date;

  city?: string;

  state?: string;

  singerType: string;

  yearsExperience: number;
}