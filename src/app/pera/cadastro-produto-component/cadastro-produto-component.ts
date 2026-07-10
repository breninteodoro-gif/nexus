import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArtigoService } from '../../core/services/artigo.service';
import { ProdutoService } from '../../core/services/produto.service';

@Component({
  selector: 'app-cadastro-produto-component',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './cadastro-produto-component.html',
  styleUrl: './cadastro-produto-component.css'
})
export class CadastroProdutoComponent  {

  private router = inject(Router);

  produtoService = inject(ProdutoService);

  private route = inject(ActivatedRoute);

  produtoId: number | null = null;

  imagemSelecionada: File | null = null;

  produtoForm = new FormGroup({

    name: new FormControl('', Validators.required),

    categoryId: new FormControl<number | null>(null, Validators.required),

    brand: new FormControl('', Validators.required),

    description: new FormControl('', Validators.required),

    price: new FormControl<number | null>(null, Validators.required),

    stockQuantity: new FormControl<number | null>(0),

    lowStockThreshold: new FormControl<number | null>(0),

    sku: new FormControl('', Validators.required)

  });

  onImagemSelecionada(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files?.length) {
      this.imagemSelecionada = input.files[0];
    }

  }

  onSubmit(): void {

    if (this.produtoForm.invalid) {

      this.produtoForm.markAllAsTouched();

      return;

    }

    const values = this.produtoForm.getRawValue();

    const formData = new FormData();

    formData.append('name', values.name!);
    formData.append('categoryId', String(values.categoryId));
    formData.append('brand', values.brand!);
    formData.append('description', values.description!);
    formData.append('price', String(values.price));
    formData.append('stockQuantity', String(values.stockQuantity));
    formData.append('lowStockThreshold', String(values.lowStockThreshold));
    formData.append('sku', values.sku!);

    if (this.imagemSelecionada) {
      formData.append('image', this.imagemSelecionada);
    }

    if (this.produtoId) {

      this.produtoService.atualizar(
        this.produtoId,
        formData
      ).subscribe({
    
        next: () => {
    
          alert('Produto atualizado com sucesso! ✅');
    
          this.router.navigate(['/admin/dashboard']);
    
        },
    
        error: (err) => {
    
          console.error(err);
    
          alert('Erro ao atualizar produto.');
    
        }
    
      });
    
    } else {
    
      this.produtoService.cadastrar(formData).subscribe({
    
        next: () => {
    
          alert('Produto cadastrado com sucesso! ✅');
    
          this.router.navigate(['/admin/dashboard']);
    
        },
    
        error: (err) => {
    
          console.error(err);
    
          alert('Erro ao cadastrar produto.');
    
        }
    
      });
    
    }

  }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');
  
    if (id) {
  
      this.produtoId = Number(id);
  
      this.produtoService.getById(this.produtoId).subscribe({
  
        next: (res) => {
  
          const produto = res.data;
  
          this.produtoForm.patchValue({
  
            name: produto.name,
            categoryId: produto.categoryId,
            brand: produto.brand,
            description: produto.description,
            price: produto.price,
            stockQuantity: produto.stockQuantity,
            lowStockThreshold: produto.lowStockThreshold,
            sku: produto.sku
  
          });
  
        },
  
        error: (err) => {
          console.error(err);
        }
  
      });
  
    }
  
  }

}