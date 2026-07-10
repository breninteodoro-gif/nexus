import { Routes } from '@angular/router';
import { InicioComponent } from './paginas/inicio-component/inicio-component';
import { Cadastro } from './morango/cadastro/cadastro';
import { Login } from './abacate/login/login';
import { CardsComponent } from './maca/cards-component/cards-component';
import { ArtigoFormComponent } from './paginas/admin/artigo-form.component/artigo-form.component';
import { DashboardComponent } from './paginas/admin/dashboard.component/dashboard.component';
import { authGuard } from './core/guards/auth-guard';
import { CadastroProdutoComponent } from './pera/cadastro-produto-component/cadastro-produto-component';
import { RecuperarSenhaComponent } from './caju/recuperar-senha-component/recuperar-senha-component';

export const routes: Routes = [
    {path:'inicio', component: InicioComponent},
    {path:'', pathMatch: 'full', redirectTo: 'inicio'},

    {path: 'cadastro', component: Cadastro},

    {path: 'login', component: Login},

    {path: 'cards', component: CardsComponent},

    {path: 'recuperar-senha', component: RecuperarSenhaComponent},
    
    {path: 'admin', canActivate: [authGuard], children: [
        {path: 'dashboard', component: DashboardComponent},
        {path: 'cadastar-artigo', component: ArtigoFormComponent},
        {path: 'cadastro-produto', component: CadastroProdutoComponent},
        {path: 'cadastro-produto/:id', component: CadastroProdutoComponent}
        ]}
    ];
