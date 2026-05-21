/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceCard {
  id: number;
  title: string;
  copy: string;
  category: string;
}

export interface AwardCard {
  id: number;
  title: string;
  copy: string;
  year?: string;
}

export interface BlogCard {
  id: number;
  title: string;
  category: string;
  readTime: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  role: string;
  rating: number;
  comment: string;
}

export interface LeadFormData {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  website: string;
}
