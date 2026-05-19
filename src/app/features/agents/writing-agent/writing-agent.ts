import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '@core/services/ai';
import { WritingRequest } from '../../../core/models/message-request.model';

@Component({
  selector: 'app-writing-agent',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './writing-agent.html',
})
export class WritingAgentComponent {
  private fb      = inject(FormBuilder);
  private aiSvc   = inject(AiService);

  loading = false;
  result  = '';
  copied  = false;
  error   = '';

  form = this.fb.group({
    contentType: ['email', Validators.required],
    recipient:   ['client', Validators.required],
    tone:        ['professional', Validators.required],
    objective:   ['', [Validators.required, Validators.minLength(10)]],
  });

  contentTypes = [
    { value: 'email',   label: '📧 Correo electrónico' },
    { value: 'message', label: '💬 Mensaje'             },
    { value: 'custom',  label: '📝 Texto personalizado' },
  ];

  recipients = [
    { value: 'client',  label: 'Cliente'        },
    { value: 'company', label: 'Empresa'         },
    { value: 'teacher', label: 'Profesor'        },
    { value: 'friend',  label: 'Amigo'           },
    { value: 'support', label: 'Soporte técnico' },
    { value: 'other',   label: 'Otro'            },
  ];

  tones = [
    { value: 'formal',       label: '🎩 Formal'      },
    { value: 'informal',     label: '😊 Informal'    },
    { value: 'professional', label: '💼 Profesional' },
    { value: 'warm',         label: '🤝 Cercano'     },
    { value: 'persuasive',   label: '🎯 Persuasivo'  },
    { value: 'friendly',     label: '✨ Amigable'    },
  ];

  async generate() {
    if (this.form.invalid) return;
    this.loading = true;
    this.result  = '';
    this.error   = '';

    try {
      const req = this.form.value as WritingRequest;
      this.result = await this.aiSvc.generateWriting(req);
    } catch (e: any) {
      this.error = 'Error al generar el contenido. Inténtalo de nuevo.';
    } finally {
      this.loading = false;
    }
  }

  async copy() {
    await navigator.clipboard.writeText(this.result);
    this.copied = true;
    setTimeout(() => this.copied = false, 2000);
  }
}