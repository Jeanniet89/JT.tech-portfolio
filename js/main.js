$(document).ready(function(){

    let $btns = $('.project-area .button-group button');
    
    $btns.click(function(e){

        $('.project-area .button-group button').removeClass('active');
            e.target.classList.add('active');

        let selector = $(e.target).attr('data-filter');
        $('.project-area .grid').isotope({
            filter: selector
        });

        return false;
    })

    const hero = document.querySelector('.site-banner');
    if (hero){
        const swatches = hero.querySelectorAll('.hero-theme-swatch');
        swatches.forEach(function(swatch){
            swatch.addEventListener('click', function(){
                hero.style.setProperty('--hero-accent', swatch.dataset.accent);
                hero.style.setProperty('--hero-accent-secondary', swatch.dataset.accentSecondary);

                swatches.forEach(function(option){
                    option.setAttribute('aria-pressed', String(option === swatch));
                });
            });
        });

        if (window.matchMedia('(pointer: fine)').matches &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
            hero.addEventListener('pointermove', function(event){
                const bounds = hero.getBoundingClientRect();
                const x = ((event.clientX - bounds.left) / bounds.width) * 100;
                const y = ((event.clientY - bounds.top) / bounds.height) * 100;
                hero.style.setProperty('--hero-pointer-x', x + '%');
                hero.style.setProperty('--hero-pointer-y', y + '%');
            }, { passive: true });
        }
    }

    $('.project-area .button-group #btn1').trigger('click');

    $('.project-area .grid .test-popup-link').magnificPopup({
        type: 'image',
        gallery:{enabled:true}
      });

      //sticky nav

      const $headerArea = $('.header_area');
      const $mainMenu = $('.site-main .header_area .main-menu');
      let nav_offset_top = $headerArea.height() + 50;
      
      function navbarFixed(){
          if ($headerArea.length){
              $(window).scroll(function(){
                  let scroll = $(window).scrollTop();
                  if(scroll >= nav_offset_top){
                      if (!$mainMenu.hasClass('navbar_fixed')){
                          $headerArea.css('min-height', $headerArea.outerHeight() + 'px');
                          $mainMenu.addClass('navbar_fixed');
                      }
                  } else {
                      $mainMenu.removeClass('navbar_fixed');
                      $headerArea.css('min-height', '');
                  }
              })
          }
      }
      navbarFixed();

      $('.header_area .navbar-collapse .nav-link').on('click', function(){
          const $navbarCollapse = $(this).closest('.navbar-collapse');
          if (window.matchMedia('(max-width: 575px)').matches && $navbarCollapse.hasClass('show')){
              $navbarCollapse.collapse('hide');
          }
      });
});

