// Conversion Store — Zustand
import { create } from 'zustand';
import api from '../api/client.js';

export const useConversionStore = create((set, get) => ({
  conversions: [],
  activeConversions: [], // in-progress
  queue: [],
  formats: [],
  isLoading: false,
  uploadProgress: {},

  setUploadProgress: (id, progress) => {
    set(state => ({
      uploadProgress: { ...state.uploadProgress, [id]: progress },
    }));
  },

  fetchFormats: async () => {
    try {
      const res = await api.get('/conversions/formats');
      set({ formats: res.data.formats });
    } catch {}
  },

  fetchConversions: async (params = {}) => {
    set({ isLoading: true });
    try {
      const res = await api.get('/conversions', { params });
      set({ conversions: res.data.conversions, isLoading: false });
      return res.data;
    } catch (err) {
      set({ isLoading: false });
      return null;
    }
  },

  addConversion: (conversion) => {
    set(state => ({
      conversions: [conversion, ...state.conversions],
      activeConversions: conversion.status === 'processing'
        ? [conversion, ...state.activeConversions]
        : state.activeConversions,
    }));
  },

  updateConversionStatus: (id, status, extra = {}) => {
    set(state => ({
      conversions: state.conversions.map(c =>
        c.id === id ? { ...c, status, ...extra } : c
      ),
      activeConversions: status === 'completed' || status === 'failed'
        ? state.activeConversions.filter(c => c.id !== id)
        : state.activeConversions,
    }));
  },

  deleteConversion: async (id) => {
    try {
      await api.delete(`/conversions/${id}`);
      set(state => ({
        conversions: state.conversions.filter(c => c.id !== id),
      }));
      return true;
    } catch {
      return false;
    }
  },

  clearCompleted: () => {
    set(state => ({
      conversions: state.conversions.filter(c => c.status !== 'completed'),
    }));
  },
}));
