import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [FormsModule],  // <- Aquí IMPORTA FormsModule
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.css']
})
export class PrincipalComponent {
  comment = '';
  containsBadWord = false;
  score = 0;

  badWords: string[] = [
    'mierda', 'porquería', 'basura', 'idiota', 'estúpido', 'asco',
    'fucking', 'idiot', 'crap', 'bastard', 'shit', 'hell', 'useless', 'awful'
  ];

  detectar() {
    const text = this.comment.toLowerCase();
    let count = 0;
    for (const word of this.badWords) {
      if (text.includes(word)) count++;
    }
    this.containsBadWord = count > 0;
    this.score = count;
  }
}
