import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { WritingRequest } from '../models/message-request.model';

@Injectable({ providedIn: 'root' })
export class AiService {
  private http = inject(HttpClient);

  // En producción, apunta a tu propio backend
  private readonly API_URL = '/api/generate';

  async generateWriting(req: WritingRequest): Promise<string> {
    const prompt = this.buildPrompt(req);

    const body = {
      contentType: req.contentType,
      recipient:   req.recipient,
      tone:        req.tone,
      objective:   req.objective,
    };

    const response: any = await firstValueFrom(
      this.http.post(this.API_URL, body)
    );

    return response.result;
  }

  private buildPrompt(req: WritingRequest): string {
    const typeMap   = { email: 'correo electrónico', message: 'mensaje', custom: 'texto' };
    const toneMap   = { formal: 'formal', informal: 'informal', professional: 'profesional',
                        warm: 'cercano y cálido', persuasive: 'persuasivo', friendly: 'amigable' };
    const recipMap  = { client: 'un cliente', company: 'una empresa', teacher: 'un profesor',
                        friend: 'un amigo', support: 'soporte técnico', other: 'alguien' };

    return `
Redacta un ${typeMap[req.contentType]} dirigido a ${recipMap[req.recipient]}.
El tono debe ser ${toneMap[req.tone]}.
El objetivo del mensaje es: ${req.objective}

Instrucciones:
- Sé conciso y claro
- Usa un lenguaje ${toneMap[req.tone]}
- Incluye saludo y despedida si es apropiado
- No añadas comentarios ni explicaciones, solo el texto final
    `.trim();
  }
}