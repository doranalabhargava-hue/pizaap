import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="home-page">
      <section class="container story">
        <h1>Our Story</h1>
        <div class="story-grid">
          <div class="story-copy">
            <p>We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Pizzeria's vouchers.</p>
            <p>Their enthusiastic response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!</p>
            <p>Ever since we launched the Tastiest Pan Pizza, people have not been able to resist the softest, cheesiest, crunchiest, butteriest Domino's Fresh Pan Pizza. They have been leaving the stage in the middle of a performance and even finding excuses to be disqualified in a football match.</p>
            <p>We launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page. Fans were given situations where they had to come up with wacky and fun excuses. The person with the best excuse won the Best Excuse Badge and won Pizzeria's vouchers.</p>
            <p>Their enthusiastic response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!</p>
          </div>
          <img class="story-image" src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&h=760&fit=crop" alt="Freshly prepared pizza">
        </div>
      </section>

      <section class="band ingredients-band">
        <div class="container band-grid image-left">
          <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&h=620&fit=crop" alt="Fresh pizza ingredients">
          <div>
            <h2>Ingredients</h2>
            <p>We're ruthless about goodness. We have no qualms about tearing up a day-old lettuce leaf or steaming a baby carrot. Cut. Cut. Chop. Chop. Steam. Steam. Stir. Stir. While they're still young and fresh—that's our motto. It makes the kitchen a better place.</p>
          </div>
        </div>
      </section>

      <section class="band chefs-band">
        <div class="container band-grid">
          <div>
            <h2>Our Chefs</h2>
            <p>They make sauces sing and salads dance. They create magic with skill, passion and fresh ingredients. They make goodness so good, it doesn't know what to do with itself. We do though. We send it to you.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900&h=620&fit=crop" alt="Professional pizza chef">
        </div>
      </section>

      <section class="delivery container">
        <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=900&h=560&fit=crop" alt="Fast pizza delivery">
        <div><span>45 min</span><h2>Delivery</h2></div>
      </section>

      <section class="home-actions container">
        <a routerLink="/order" class="btn btn-primary">Order Pizza</a>
        <a routerLink="/build" class="btn btn-dark">Build Your Pizza</a>
      </section>
    </main>
  `,
  styles: [`
    .home-page{background:#fff;padding:28px 0 50px}
    .story h1{text-align:center;font-size:34px;margin:8px 0 30px;font-weight:500}
    .story-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:48px;align-items:start}
    .story-copy p{font-size:15px;line-height:1.65;color:#333;margin:0 0 17px}
    .story-image{width:100%;height:470px;object-fit:cover}
    .band{padding:38px 0}
    .band-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:60px}
    .band img{width:100%;height:285px;object-fit:cover}
    .band h2{font-size:34px;font-weight:500;margin:0 0 16px}
    .band p{font-size:15px;line-height:1.75;color:#333}
    .ingredients-band{margin-top:22px;background:#fafafa}
    .chefs-band{background:#fff}
    .delivery{display:grid;grid-template-columns:1.2fr .8fr;align-items:center;gap:55px;padding-top:20px}
    .delivery img{width:100%;height:280px;object-fit:cover}
    .delivery div{text-align:center}.delivery span{font-size:58px;font-weight:700;color:#f6a800}.delivery h2{font-size:34px;margin:0;font-weight:500}
    .home-actions{display:flex;justify-content:center;gap:14px;margin-top:34px}
    @media(max-width:760px){.story-grid,.band-grid,.delivery{grid-template-columns:1fr;gap:24px}.story-image{height:300px}.image-left img{order:2}.band img,.delivery img{height:240px}.story h1{font-size:30px}}
  `]
})
export class HomeComponent {}
