import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CartService } from './services/cart.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <nav class="container nav">
        <a routerLink="/" class="brand" aria-label="Go to Pizzeria home page" title="Home">
          <span class="brand-name">Pizzeria</span>
          <span class="logo-mark" aria-hidden="true">
            <span class="slice">🍕</span>
          </span>
        </a>

        <div class="links">
          <a routerLink="/order" routerLinkActive="active">Order Pizza</a>
          <a routerLink="/build" routerLinkActive="active">Build Ur Pizza</a>
        </div>

        <div class="actions">
          @if (auth.user()) {
            <span class="user">{{ auth.user() }}</span>
            <button class="auth-btn" (click)="auth.logout()">Logout</button>
          } @else {
            <a routerLink="/login" class="auth-btn">Sign In / Login</a>
          }
          <a routerLink="/cart" class="cart">🛒 Shopping cart <b>{{ cart.count() }}</b></a>
        </div>
      </nav>
    </header>

    <router-outlet />

    <footer>Copyright © 2026 Pizzeria. All rights reserved.</footer>
  `,
  styles: [`
    .header{background:#050505;color:#fff;position:sticky;top:0;z-index:20;box-shadow:0 3px 15px #0003}
    .nav{min-height:74px;display:flex;align-items:center;gap:30px}
    .brand{display:flex;align-items:center;gap:10px;min-width:190px;color:#fff}
    .brand-name{font-size:30px;font-weight:500;letter-spacing:.2px}
    .logo-mark{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:#fff;border:3px solid #f6a800;box-shadow:inset 0 0 0 2px #111}
    .slice{font-size:31px;line-height:1;transform:rotate(-8deg)}
    .links{display:flex;gap:26px;flex:1}
    .links a{padding:27px 0;color:#ddd;font-size:15px}
    .links a.active,.links a:hover{color:#f6a800}
    .actions{display:flex;align-items:center;gap:10px}
    .cart,.auth-btn{background:#f6a800;color:#111;border:0;padding:11px 14px;border-radius:4px;font-weight:700}
    .auth-btn{background:#2b2b2b;color:#fff}
    .user{max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .cart b{background:#111;color:#fff;border-radius:50%;padding:2px 7px;margin-left:4px}
    footer{text-align:center;color:#a46f00;padding:16px;background:#fff;border-top:1px solid #eee}
    @media(max-width:850px){.nav{flex-wrap:wrap;padding:10px 0}.links{order:3;width:100%;justify-content:center}.actions{margin-left:auto}}
    @media(max-width:570px){.brand-name{display:none}.brand{min-width:auto}.actions{gap:5px}.cart,.auth-btn{padding:9px;font-size:12px}.user{display:none}}
  `]
})
export class AppComponent {
  constructor(public readonly cart: CartService, public readonly auth: AuthService) {}
}
