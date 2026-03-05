import api from './axios';

const BASE = '/relacion-laboral';

export const crearRelacionLaboral = async (dto) => {
  const response = await api.post(BASE, dto);
  return response.data;
};

export const obtenerRelacionesLaborales = async () => {
  const response = await api.get(BASE);
  return response.data;
};

export const obtenerRelacionLaboralPorEmpleado = async (idEmpleado) => {
  const response = await api.get(`${BASE}/empleado/${idEmpleado}`);
  return response.data;
};

export const obtenerRelacionLaboralPorId = async (id) => {
  const response = await api.get(`${BASE}/${id}`);
  return response.data;
};

export const finalizarRelacionLaboral = async (id) => {
  const response = await api.patch(`${BASE}/${id}/finalizar`);
  return response.data;
};