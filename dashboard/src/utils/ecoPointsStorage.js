import {
  createInitialCommunityState,
  createInitialEcoPointsState,
} from '../data/ecoStoreData';

export const ECO_POINTS_STORAGE_KEY = 'cyclie_eco_points_v1';
export const ECO_POINTS_EVENT = 'cyclie-eco-points-updated';
export const COMMUNITY_STORAGE_KEY = 'cyclie_community_state_v1';
export const COMMUNITY_EVENT = 'cyclie-community-updated';
export const DASHBOARD_STORAGE_KEY = 'cyclie_dashboard_state_v1';
export const DASHBOARD_EVENT = 'cyclie-dashboard-updated';

export function loadEcoPointsState() {
  try {
    const raw = localStorage.getItem(ECO_POINTS_STORAGE_KEY);
    if (!raw) return createInitialEcoPointsState();
    const parsed = JSON.parse(raw);
    if (typeof parsed?.points !== 'number' || !Array.isArray(parsed?.submissions)) {
      return createInitialEcoPointsState();
    }
    return {
      ...parsed,
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      publishedProducts: Array.isArray(parsed.publishedProducts) ? parsed.publishedProducts : [],
    };
  } catch {
    return createInitialEcoPointsState();
  }
}

export function saveEcoPointsState(state) {
  try {
    localStorage.setItem(ECO_POINTS_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(ECO_POINTS_EVENT, { detail: state }));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetEcoPointsState() {
  const fresh = createInitialEcoPointsState();
  saveEcoPointsState(fresh);
  return fresh;
}

export function loadCommunityState() {
  try {
    const raw = localStorage.getItem(COMMUNITY_STORAGE_KEY);
    if (!raw) return createInitialCommunityState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.bookings) || !Array.isArray(parsed?.drives)) {
      return createInitialCommunityState();
    }
    return parsed;
  } catch {
    return createInitialCommunityState();
  }
}

export function saveCommunityState(state) {
  try {
    localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent(COMMUNITY_EVENT, { detail: state }));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetCommunityState() {
  const fresh = createInitialCommunityState();
  saveCommunityState(fresh);
  return fresh;
}

/**
 * Compresses an uploaded image file to a lightweight JPEG DataURL
 * so thumbnail previews persist cleanly in localStorage across reloads.
 */
export function fileToThumbnailDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const maxW = 560;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
