class Firework {
    constructor(x, y) {
        this.x = x + window.scrollX;
        this.y = y + window.scrollY;
        this.size = Math.floor(Math.random() * 20) + 5;
        this.animationDuration = Math.random() * 2 + 20;
        this.fadeOutDelay = Math.random() * 2 + 20;
        this.window = window;
        this.winX = this.window.innerWidth;
        this.winY = this.window.innerHeight;

        // if(this.x > this.winX){
        //   this.x = Math.floor(Math.random() * this.winX);
        // }
        //
        // if(this.y > this.winY){
        //   this.y = Math.floor(Math.random() * this.winY) ;
        // }
        // console.log(this.y)
        this.flies = document.createElement('DIV');
        this.flies.className = 'firework';
        this.flies.style.left = this.x + 'px';
        this.flies.style.top = this.y + 'px';
        this.flies.style.width = this.size + 'px';
        this.flies.style.height = this.size + 'px';
        this.flies.style.animationDuration = this.animationDuration + 's';

        document.querySelector('.xkllskll3d').appendChild(this.flies);

        setTimeout(() => {
            this.fadeOut();
        }, this.fadeOutDelay * 1000);

        // alert(this.flies.style.left);
    }

    fadeOut() {
        this.flies.style.opacity = 0;
        setTimeout(() => {
            this.flies.remove();
        }, 1000);
    }



    static randomPosition() {
        let x = Math.floor(Math.random() * window.innerWidth);
        const y = Math.floor(Math.random() * window.innerHeight);
        if(x >= window.innerWidth - 100){
        //   x = x / window.innerWidth;
          x = window.innerWidth / 2;
        }
        return { x, y };
    }

    static createRandomFirework() {
        const { x, y } = Firework.randomPosition();
        new Firework(x, y);
    }


}

// Automatically create fireworks at random intervals
setInterval(() => {
     Firework.createRandomFirework();
}, 500); // Adjust the interval time as needed



class Skill {
  constructor(html, css, btstrp, js,python , mysql, django, ps){
    this.HTML = html;
    this.CSS = css;
    this.bootstrap = btstrp;
    this.Javascript = js;
    this.Python = python;
    this.MySQl = mysql;
    this.Django = django;
    this.pSolve = ps;
  }

  html(){
    const html = document.querySelector('.' + this.HTML[0]);
          html.innerHTML = this.HTML[1];
          document.querySelector('#' + this.HTML[0]).innerHTML = this.HTML[0];
    const parent = html.parentElement.parentElement.parentElement;
    let pppp = parent.querySelector('.__selecting__');
        pppp.style.setProperty('height', this.HTML[1] + '%');
        pppp.setAttribute('data-value', this.HTML[1]);
  }

  css(){
    const css = document.querySelector('.' + this.CSS[0]);
          css.innerHTML = this.CSS[1];
          document.querySelector('#' + this.CSS[0]).innerHTML = this.CSS[0];
    const parent = css.parentElement.parentElement.parentElement;
    let pppp = parent.querySelector('.__selecting__');
        pppp.style.setProperty('height', this.CSS[1] + '%');
        pppp.setAttribute('data-value', this.CSS[1]);

    }

  boots(){
      const bst = document.querySelector('.' + this.bootstrap[0]);
            bst.innerHTML = this.bootstrap[1];
            document.querySelector('#' + this.bootstrap[0]).innerHTML = this.bootstrap[0];
      const parent = bst.parentElement.parentElement.parentElement;
      let pppp = parent.querySelector('.__selecting__');
        pppp.style.setProperty('height', this.bootstrap[1] + '%');
        pppp.setAttribute('data-value', this.bootstrap[1]);

    }

  javascript(){
        const js = document.querySelector('.' + this.Javascript[0]);
              js.innerHTML = this.Javascript[1];
              document.querySelector('#' + this.Javascript[0]).innerHTML = this.Javascript[0];
        const parent = js.parentElement.parentElement.parentElement;
        let pppp = parent.querySelector('.__selecting__');
        pppp.style.setProperty('height', this.Javascript[1] + '%');
        pppp.setAttribute('data-value', this.Javascript[1]);

      }

      python(){
            const python = document.querySelector('.' + this.Python[0]);
                  python.innerHTML = this.Python[1];
                  document.querySelector('#' + this.Python[0]).innerHTML = this.Python[0];
            const parent = python.parentElement.parentElement.parentElement;
            let pppp = parent.querySelector('.__selecting__');
                pppp.style.setProperty('height', this.Python[1] + '%');
                pppp.setAttribute('data-value', this.Python[1]);

      }

      mysql(){
            const sql = document.querySelector('.' + this.MySQl[0]);
                  sql.innerHTML = this.MySQl[1];
                  document.querySelector('#' + this.MySQl[0]).innerHTML = this.MySQl[0];
            const parent = sql.parentElement.parentElement.parentElement;
            let pppp = parent.querySelector('.__selecting__');
                pppp.style.setProperty('height', this.MySQl[1] + '%');
                pppp.setAttribute('data-value', this.MySQl[1]);

      }

      solving(){
            const sql = document.querySelector('.' + this.pSolve[0]);
                  sql.innerHTML = this.pSolve[1];
                  document.querySelector('#' + this.pSolve[0]).innerHTML = this.pSolve[2];
            const parent = sql.parentElement.parentElement.parentElement;
            let pppp = parent.querySelector('.__selecting__');
                pppp.style.setProperty('height', this.pSolve[1] + '%');
                pppp.setAttribute('data-value', this.pSolve[1]);

      }

      django(){
            const django = document.querySelector('.' + this.Django[0]);
                  django.innerHTML = this.Django[1];
                  document.querySelector('#' + this.Django[0]).innerHTML = this.Django[0];
            const parent = django.parentElement.parentElement.parentElement;
            let pppp = parent.querySelector('.__selecting__');
                pppp.style.setProperty('height', this.Django[1] + '%');
                pppp.setAttribute('data-value', this.Django[1]);
      }
}
