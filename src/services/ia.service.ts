import api from '@/lib/api';
import { ConsultaIA, ConsultaIAResponse } from '@/types';

export const iaService = {
  async consultar(consulta: ConsultaIA): Promise<ConsultaIAResponse> {
    const { data } = await api.post<ConsultaIAResponse>('/api/ia/consultar', consulta);
    return data;
  },
};