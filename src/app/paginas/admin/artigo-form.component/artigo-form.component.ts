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
    produto : new FormControl("", [Validators.required]),
    marca : new FormControl("", [Validators.required]),
    descricao : new FormControl("", [Validators.required]),
    categoria : new FormControl("", [Validators.required]), 
    quantidade_estoque : new FormControl("", [Validators.required]),
    preco : new FormControl("", [Validators.required]),
    limite_estoque_baixo : new FormControl("", [Validators.required])
  })
  onFileChange(event:Event){
    const input = event.target as HTMLInputElement;
    this.imagemSelecionada = input?.files?.[0] ?? null
  }
  
  onSubmit(): void {
    const formData = new FormData();
    const values = this.artigoForm.value;

    formData.append('marca', String(values.marca))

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
