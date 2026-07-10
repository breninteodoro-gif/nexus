import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ArtigoService } from '../../../core/services/artigo.service';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-artigo-form.component',
  imports: [ReactiveFormsModule],
  templateUrl: './artigo-form.component.html',
  styleUrl: './artigo-form.component.css',
})
export class ArtigoFormComponent implements OnInit {

  artigoService = inject(ArtigoService)
  activatedRoute = inject(ActivatedRoute)
  router = inject(Router)
  
  imagemSelecionada: File | null = null
  id: any

  artigoForm = new FormGroup({
    produto : new FormControl("", [Validators.required]),
    marca : new FormControl("", [Validators.required]),
    descricao : new FormControl("", [Validators.required]),
    categoria : new FormControl("", [Validators.required]), 
    quantidade_estoque : new FormControl("", [Validators.required]),
    preco : new FormControl("", [Validators.required]),
    limite_estoque_baixo : new FormControl("", [Validators.required])
  })

  ngOnInit(): void {
    this.id = this.activatedRoute.snapshot.paramMap.get("id")
    if(this.id) {
      this.artigoService.getById(this.id).subscribe({
        next: (res) => {
          this.artigoForm.patchValue({
            produto: res.produto,
            descricao: res.descricao,
            categoria: res.categoria,
            quantidade_estoque : res.quantidade_estoque,
            preco : res.preco,
            limite_estoque_baixo : res.preco

          })
        }
      })
    }
  }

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
