// Master Data API Service
// Handles all CRUD operations for Lead, Project, and Booking master data

import { authenticatedFetch, handleApiResponse } from './api.ts';

// ==================== LEAD MASTER DATA APIs ====================

// 1. Lead Status
export const leadStatusApi = {
  getAll: () => authenticatedFetch('/admin/lead/status'),
  getActive: () => authenticatedFetch('/admin/lead/status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/status/${id}`),
  create: (data: { leadStatuse: string; leadDesc?: string; status: number }) =>
    authenticatedFetch('/admin/lead/status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { leadStatuse: string; leadDesc?: string; status: number }) =>
    authenticatedFetch(`/admin/lead/status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/status/${id}`, { method: 'DELETE' }),
};

// 2. Channel Source
export const channelSourceApi = {
  getAll: () => authenticatedFetch('/admin/lead/channel-source'),
  getActive: () => authenticatedFetch('/admin/lead/channel-source/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/channel-source/${id}`),
  create: (data: { channelSource: string; status: number }) =>
    authenticatedFetch('/admin/lead/channel-source', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { channelSource: string; status: number }) =>
    authenticatedFetch(`/admin/lead/channel-source/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/channel-source/${id}`, { method: 'DELETE' }),
};

// 3. Source Name
export const sourceNameApi = {
  getAll: () => authenticatedFetch('/admin/lead/source-name'),
  getActive: () => authenticatedFetch('/admin/lead/source-name/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/source-name/${id}`),
  create: (data: { sourseName: string; sourseDetails?: string; status: number }) =>
    authenticatedFetch('/admin/lead/source-name', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { sourseName: string; sourseDetails?: string; status: number }) =>
    authenticatedFetch(`/admin/lead/source-name/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/source-name/${id}`, { method: 'DELETE' }),
};

// 4. Task Priority
export const taskPriorityApi = {
  getAll: () => authenticatedFetch('/admin/lead/task-priority'),
  getActive: () => authenticatedFetch('/admin/lead/task-priority/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/task-priority/${id}`),
  create: (data: { taskPriority: string; status: number }) =>
    authenticatedFetch('/admin/lead/task-priority', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { taskPriority: string; status: number }) =>
    authenticatedFetch(`/admin/lead/task-priority/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/task-priority/${id}`, { method: 'DELETE' }),
};

// 5. Site Visit Status
export const siteVisitStatusApi = {
  getAll: () => authenticatedFetch('/admin/lead/site-visit-status'),
  getActive: () => authenticatedFetch('/admin/lead/site-visit-status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/site-visit-status/${id}`),
  create: (data: { siteVisitStatus: string; status: number }) =>
    authenticatedFetch('/admin/lead/site-visit-status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { siteVisitStatus: string; status: number }) =>
    authenticatedFetch(`/admin/lead/site-visit-status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/site-visit-status/${id}`, { method: 'DELETE' }),
};

// 6. Budget
export const budgetApi = {
  getAll: () => authenticatedFetch('/admin/lead/budget'),
  getActive: () => authenticatedFetch('/admin/lead/budget/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/budget/${id}`),
  create: (data: { budget: string; status: number }) =>
    authenticatedFetch('/admin/lead/budget', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { budget: string; status: number }) =>
    authenticatedFetch(`/admin/lead/budget/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/budget/${id}`, { method: 'DELETE' }),
};

// 7. Client Profile
export const clientProfileApi = {
  getAll: () => authenticatedFetch('/admin/lead/client-profile'),
  getActive: () => authenticatedFetch('/admin/lead/client-profile/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/client-profile/${id}`),
  create: (data: { clientProfile: string; status: number }) =>
    authenticatedFetch('/admin/lead/client-profile', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { clientProfile: string; status: number }) =>
    authenticatedFetch(`/admin/lead/client-profile/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/client-profile/${id}`, { method: 'DELETE' }),
};

// 8. Preferred Location
export const preferredLocationApi = {
  getAll: () => authenticatedFetch('/admin/lead/preferred-location'),
  getActive: () => authenticatedFetch('/admin/lead/preferred-location/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/preferred-location/${id}`),
  create: (data: { preferredLocation: string; status: number }) =>
    authenticatedFetch('/admin/lead/preferred-location', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { preferredLocation: string; status: number }) =>
    authenticatedFetch(`/admin/lead/preferred-location/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/preferred-location/${id}`, { method: 'DELETE' }),
};

// 9. Current Living Place
export const currentLivingPlaceApi = {
  getAll: () => authenticatedFetch('/admin/lead/current-living-place'),
  getActive: () => authenticatedFetch('/admin/lead/current-living-place/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/current-living-place/${id}`),
  create: (data: { currentLivingPlace: string; status: number }) =>
    authenticatedFetch('/admin/lead/current-living-place', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { currentLivingPlace: string; status: number }) =>
    authenticatedFetch(`/admin/lead/current-living-place/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/current-living-place/${id}`, { method: 'DELETE' }),
};

// 10. Initial Interest
export const initialInterestApi = {
  getAll: () => authenticatedFetch('/admin/lead/initial-interest'),
  getActive: () => authenticatedFetch('/admin/lead/initial-interest/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/initial-interest/${id}`),
  create: (data: { interestName: string; interestDesc?: string; status: number }) =>
    authenticatedFetch('/admin/lead/initial-interest', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { interestName: string; interestDesc?: string; status: number }) =>
    authenticatedFetch(`/admin/lead/initial-interest/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/initial-interest/${id}`, { method: 'DELETE' }),
};

// 11. Followup Type
export const followupTypeApi = {
  getAll: () => authenticatedFetch('/admin/lead/followup-type'),
  getActive: () => authenticatedFetch('/admin/lead/followup-type/active'),
  getById: (id: number) => authenticatedFetch(`/admin/lead/followup-type/${id}`),
  create: (data: { followupTypeName: string; followupTypeDesc?: string; status: number }) =>
    authenticatedFetch('/admin/lead/followup-type', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { followupTypeName: string; followupTypeDesc?: string; status: number }) =>
    authenticatedFetch(`/admin/lead/followup-type/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/lead/followup-type/${id}`, { method: 'DELETE' }),
};

// ==================== PROJECT MASTER DATA APIs ====================

// 12. Project Type
export const projectTypeApi = {
  getAll: () => authenticatedFetch('/admin/project/type'),
  getActive: () => authenticatedFetch('/admin/project/type/active'),
  getById: (id: number) => authenticatedFetch(`/admin/project/type/${id}`),
  create: (data: { projectType: string; status: number }) =>
    authenticatedFetch('/admin/project/type', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { projectType: string; status: number }) =>
    authenticatedFetch(`/admin/project/type/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/project/type/${id}`, { method: 'DELETE' }),
};

// 13. Project Status
export const projectStatusApi = {
  getAll: () => authenticatedFetch('/admin/project/project-status'),
  getActive: () => authenticatedFetch('/admin/project/project-status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/project/project-status/${id}`),
  create: (data: { projectStatus: string; status: number }) =>
    authenticatedFetch('/admin/project/project-status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { projectStatus: string; status: number }) =>
    authenticatedFetch(`/admin/project/project-status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/project/project-status/${id}`, { method: 'DELETE' }),
};

// 14. Unit Type
export const unitTypeApi = {
  getAll: () => authenticatedFetch('/admin/project/unit-type'),
  getActive: () => authenticatedFetch('/admin/project/unit-type/active'),
  getById: (id: number) => authenticatedFetch(`/admin/project/unit-type/${id}`),
  create: (data: { unitType: string; status: number }) =>
    authenticatedFetch('/admin/project/unit-type', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { unitType: string; status: number }) =>
    authenticatedFetch(`/admin/project/unit-type/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/project/unit-type/${id}`, { method: 'DELETE' }),
};

// 15. Inventory Status
export const inventoryStatusApi = {
  getAll: () => authenticatedFetch('/admin/project/inventory-status'),
  getActive: () => authenticatedFetch('/admin/project/inventory-status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/project/inventory-status/${id}`),
  create: (data: { inventoryStatus: string; status: number }) =>
    authenticatedFetch('/admin/project/inventory-status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { inventoryStatus: string; status: number }) =>
    authenticatedFetch(`/admin/project/inventory-status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/project/inventory-status/${id}`, { method: 'DELETE' }),
};

// ==================== BOOKING MASTER DATA APIs ====================

// 16. Booking Status
export const bookingStatusApi = {
  getAll: () => authenticatedFetch('/admin/booking/status'),
  getActive: () => authenticatedFetch('/admin/booking/status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/booking/status/${id}`),
  create: (data: { bookingStatus: string; desc?: string; status: number }) =>
    authenticatedFetch('/admin/booking/status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { bookingStatus: string; desc?: string; status: number }) =>
    authenticatedFetch(`/admin/booking/status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/booking/status/${id}`, { method: 'DELETE' }),
};

// 17. Agreement Status
export const agreementStatusApi = {
  getAll: () => authenticatedFetch('/admin/booking/agreement-status'),
  getActive: () => authenticatedFetch('/admin/booking/agreement-status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/booking/agreement-status/${id}`),
  create: (data: { bookingAgreementStatus: string; desc?: string; status: number }) =>
    authenticatedFetch('/admin/booking/agreement-status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { bookingAgreementStatus: string; desc?: string; status: number }) =>
    authenticatedFetch(`/admin/booking/agreement-status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/booking/agreement-status/${id}`, { method: 'DELETE' }),
};

// 18. Possession Status
export const possessionStatusApi = {
  getAll: () => authenticatedFetch('/admin/booking/possession-status'),
  getActive: () => authenticatedFetch('/admin/booking/possession-status/active'),
  getById: (id: number) => authenticatedFetch(`/admin/booking/possession-status/${id}`),
  create: (data: { possessionStatus: string; desc?: string; status: number }) =>
    authenticatedFetch('/admin/booking/possession-status', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { possessionStatus: string; desc?: string; status: number }) =>
    authenticatedFetch(`/admin/booking/possession-status/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/booking/possession-status/${id}`, { method: 'DELETE' }),
};

// 19. Payment Plan
export const paymentPlanApi = {
  getAll: () => authenticatedFetch('/admin/booking/payment-plan'),
  getActive: () => authenticatedFetch('/admin/booking/payment-plan/active'),
  getById: (id: number) => authenticatedFetch(`/admin/booking/payment-plan/${id}`),
  create: (data: { milestoneName: string; percentage: number; completionDate: string; status: number }) =>
    authenticatedFetch('/admin/booking/payment-plan', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: number, data: { milestoneName: string; percentage: number; completionDate: string; status: number }) =>
    authenticatedFetch(`/admin/booking/payment-plan/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: number) =>
    authenticatedFetch(`/admin/booking/payment-plan/${id}`, { method: 'DELETE' }),
};

export { handleApiResponse };
