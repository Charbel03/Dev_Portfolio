import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { prefersReducedMotion } from '../../config';
import { PreferencesService } from '../../services/preferences.service';

const WORD = 'charbel';
const TYPE_MS = 120;
const DELETE_MS = 70;
const HOLD_FULL_MS = 2400;
const HOLD_EMPTY_MS = 600;

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly prefs = inject(PreferencesService);

  protected readonly navItems = [
    { id: 'om', label: 'about.md' },
    { id: 'utbildning', label: 'Education.java' },
    { id: 'stack', label: 'stack.json' },
    { id: 'erfarenhet', label: 'experience.log' },
    { id: 'projekt', label: 'projects/' },
    { id: 'kontakt', label: 'contact.sh' },
  ];

  protected readonly dark = computed(() => this.prefs.theme() === 'dark');

  private readonly reduced = prefersReducedMotion();
  protected readonly typed = signal(this.reduced ? WORD : '');
  protected readonly typing = signal(false);

  constructor() {
    if (this.reduced) return;

    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const len = this.typed().length;
      if (deleting && len === 0) {
        deleting = false;
        this.typing.set(false);
        timer = setTimeout(step, HOLD_EMPTY_MS);
      } else if (!deleting && len === WORD.length) {
        deleting = true;
        this.typing.set(false);
        timer = setTimeout(step, HOLD_FULL_MS);
      } else {
        this.typing.set(true);
        this.typed.set(WORD.slice(0, len + (deleting ? -1 : 1)));
        timer = setTimeout(step, deleting ? DELETE_MS : TYPE_MS + Math.random() * 60);
      }
    };

    timer = setTimeout(step, HOLD_EMPTY_MS);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
