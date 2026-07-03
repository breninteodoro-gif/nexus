import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ArtigoService } from '../../../core/services/artigo.service';

@Component({
  selector: 'app-artigo-form.component',
  imports: [ReactiveFormsModule],
  templateUrl: './artigo-form.component.html',
  styleUrl: './artigo-form.component.css',
})
export class ArtigoFormComponent {

  artigoService = inject(ArtigoService)
  imagemSelecionada: File | null = null
  artigoForm = new FormGroup({
    produto : new FormGroup("", [Validators.required]),
    titulo : new FormControl("", [Validators.required]),
    descricao : new FormControl("", [Validators.required]),
    categoria : new FormControl("", [Validators.required]), 
    tempo_leitura : new FormControl("", [Validators.required]),
    preco : new FormControl("", [Validators.required]),
    data_publicacao : new FormControl("", [Validators.required])
  })
  onFileChange(event:Event){
    const input = event.target as HTMLInputElement;
    this.imagemSelecionada = input?.files?.[0] ?? null
  }
  
  onSubmit(): void {
    const formData = new FormData();
    const values = this.artigoForm.value;

    formData.append('titulo', String(values.titulo))

    Object.entries(values).forEach(([key, value]) =>{
      formData.append(key, String(value))
    });

    if(this.imagemSelecionada) {
      formData.append("imagem", this.imagemSelecionada)
    }
    this.artigoService.cadastro(formData).subscribe({
      next: ( ) => {
        alert("Publicado com sucesso!")
      }
    })

  }

}
