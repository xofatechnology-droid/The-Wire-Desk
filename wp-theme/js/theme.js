/**
 * The-Wire-Desk Theme JavaScript
 * Handles hero slider, search modal, mobile menu, animations, and interactions.
 */

( function() {
	'use strict';

	// ========================================================================
	// Hero Slider
	// ========================================================================
	function initHeroSlider() {
		const slides = document.querySelectorAll( '.hero-slide' );
		const dots = document.querySelectorAll( '.hero-dot' );
		const prevBtn = document.querySelector( '.hero-nav-prev' );
		const nextBtn = document.querySelector( '.hero-nav-next' );
		let current = 0;
		let timer;

		if ( slides.length === 0 ) return;

		function showSlide( index ) {
			slides.forEach( ( slide, i ) => {
				slide.classList.toggle( 'active', i === index );
			} );
			dots.forEach( ( dot, i ) => {
				dot.classList.toggle( 'active', i === index );
			} );
			current = index;
		}

		function nextSlide() {
			const next = ( current + 1 ) % slides.length;
			showSlide( next );
		}

		function prevSlide() {
			const prev = ( current - 1 + slides.length ) % slides.length;
			showSlide( prev );
		}

		function startTimer() {
			timer = setInterval( nextSlide, 6000 );
		}

		function stopTimer() {
			clearInterval( timer );
		}

		if ( prevBtn && nextBtn ) {
			prevBtn.addEventListener( 'click', () => {
				prevSlide();
				stopTimer();
				startTimer();
			} );
			nextBtn.addEventListener( 'click', () => {
				nextSlide();
				stopTimer();
				startTimer();
			} );
		}

		dots.forEach( ( dot, index ) => {
			dot.addEventListener( 'click', () => {
				showSlide( index );
				stopTimer();
				startTimer();
			} );
		} );

		const slider = document.querySelector( '.hero-slider' );
		const reducedMotion = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( slider ) {
			slider.addEventListener( 'mouseenter', stopTimer );
			slider.addEventListener( 'mouseleave', () => {
				startTimer();
				if ( ! reducedMotion ) {
					slides.forEach( ( s ) => {
						const bg = s.querySelector( '.hero-slide-bg' );
						if ( bg ) bg.style.transform = '';
					} );
				}
			} );
			if ( ! reducedMotion ) {
				slider.addEventListener( 'mousemove', ( e ) => {
					const rect = slider.getBoundingClientRect();
					const x = ( ( e.clientX - rect.left ) / rect.width - 0.5 ) * -14;
					const y = ( ( e.clientY - rect.top ) / rect.height - 0.5 ) * -10;
					const activeBg = slider.querySelector( '.hero-slide.active .hero-slide-bg' );
					if ( activeBg ) {
						activeBg.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.04)`;
					}
				} );
			}
		}

		startTimer();
	}

	// ========================================================================
	// Search Modal
	// ========================================================================
	function initSearchModal() {
		const searchToggle = document.getElementById( 'search-toggle' );
		const searchModal = document.getElementById( 'search-modal' );
		const searchClose = document.getElementById( 'search-close' );
		const searchInput = searchModal ? searchModal.querySelector( 'input[name="s"]' ) : null;

		if ( ! searchToggle || ! searchModal || ! searchClose ) return;

		function openSearch() {
			searchModal.classList.add( 'active' );
			document.body.style.overflow = 'hidden';
			if ( searchInput ) {
				setTimeout( () => searchInput.focus(), 100 );
			}
		}

		function closeSearch() {
			searchModal.classList.remove( 'active' );
			document.body.style.overflow = '';
		}

		searchToggle.addEventListener( 'click', openSearch );
		searchClose.addEventListener( 'click', closeSearch );

		searchModal.addEventListener( 'click', ( e ) => {
			if ( e.target === searchModal ) {
				closeSearch();
			}
		} );

		document.addEventListener( 'keydown', ( e ) => {
			if ( e.key === 'Escape' && searchModal.classList.contains( 'active' ) ) {
				closeSearch();
			}
		} );
	}

	// ========================================================================
	// Mobile Menu
	// ========================================================================
	function initMobileMenu() {
		const mobileToggle = document.querySelector( '.mobile-menu-toggle' );
		const mobileMenu = document.getElementById( 'mobile-menu' );
		const mobileClose = document.getElementById( 'mobile-close' );

		if ( ! mobileToggle || ! mobileMenu || ! mobileClose ) return;

		function openMenu() {
			mobileMenu.classList.add( 'active' );
			document.body.style.overflow = 'hidden';
			mobileToggle.setAttribute( 'aria-expanded', 'true' );
		}

		function closeMenu() {
			mobileMenu.classList.remove( 'active' );
			document.body.style.overflow = '';
			mobileToggle.setAttribute( 'aria-expanded', 'false' );
		}

		mobileToggle.addEventListener( 'click', openMenu );
		mobileClose.addEventListener( 'click', closeMenu );

		document.addEventListener( 'keydown', ( e ) => {
			if ( e.key === 'Escape' && mobileMenu.classList.contains( 'active' ) ) {
				closeMenu();
			}
		} );
	}

	// ========================================================================
	// Sticky Header
	// ========================================================================
	function initStickyHeader() {
		const header = document.getElementById( 'site-header' );
		if ( ! header ) return;

		let lastScroll = 0;
		window.addEventListener( 'scroll', () => {
			const currentScroll = window.pageYOffset;
			if ( currentScroll > 50 ) {
				header.classList.add( 'scrolled' );
			} else {
				header.classList.remove( 'scrolled' );
			}
			lastScroll = currentScroll;
		}, { passive: true } );
	}

	// ========================================================================
	// Reading Progress Bar
	// ========================================================================
	function initReadingProgress() {
		const progressBar = document.querySelector( '.reading-progress-bar' );
		if ( ! progressBar ) return;

		window.addEventListener( 'scroll', () => {
			const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
			const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
			const scrolled = ( winScroll / height ) * 100;
			progressBar.style.width = scrolled + '%';
		}, { passive: true } );
	}

	// ========================================================================
	// Scroll Reveal Animations
	// ========================================================================
	function initScrollReveal() {
		const reveals = document.querySelectorAll( '.reveal' );
		if ( reveals.length === 0 ) return;

		const observerOptions = {
			threshold: 0.1,
			rootMargin: '0px 0px -50px 0px',
		};

		const observer = new IntersectionObserver( ( entries ) => {
			entries.forEach( ( entry ) => {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'active' );
				}
			} );
		}, observerOptions );

		reveals.forEach( ( el ) => observer.observe( el ) );
	}

	// ========================================================================
	// Newsletter Form (AJAX-ready)
	// ========================================================================
	function initNewsletter() {
		const forms = document.querySelectorAll( 'form[action*="newsletter"]' );
		forms.forEach( ( form ) => {
			form.addEventListener( 'submit', ( e ) => {
				e.preventDefault();
				const email = form.querySelector( 'input[name="email"]' );
				const btn = form.querySelector( 'button[type="submit"]' );
				const originalText = btn.textContent;

				btn.textContent = 'Subscribing...';
				btn.disabled = true;

				fetch( twdConfig.ajaxUrl, {
					method: 'POST',
					headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
					body: new URLSearchParams( {
						action: 'twd_newsletter_subscribe',
						email: email.value,
						nonce: twdConfig.nonce,
					} ),
				} )
					.then( ( response ) => response.json() )
					.then( ( data ) => {
						if ( data.success ) {
							btn.textContent = 'Subscribed!';
							btn.style.backgroundColor = '#10B981';
							email.value = '';
							setTimeout( () => {
								btn.textContent = originalText;
								btn.style.backgroundColor = '';
								btn.disabled = false;
							}, 2000 );
						} else {
							btn.textContent = 'Error';
							setTimeout( () => {
								btn.textContent = originalText;
								btn.disabled = false;
							}, 2000 );
						}
					} )
					.catch( () => {
						btn.textContent = 'Error';
						setTimeout( () => {
							btn.textContent = originalText;
							btn.disabled = false;
						}, 2000 );
					} );
			} );
		} );
	}

	// ========================================================================
	// Smooth Scroll for Anchor Links
	// ========================================================================
	function initSmoothScroll() {
		document.querySelectorAll( 'a[href^="#"]' ).forEach( ( anchor ) => {
			anchor.addEventListener( 'click', function ( e ) {
				const target = document.querySelector( this.getAttribute( 'href' ) );
				if ( target ) {
					e.preventDefault();
					target.scrollIntoView( { behavior: 'smooth' } );
				}
			} );
		} );
	}

	// ========================================================================
	// Initialize All
	// ========================================================================
	document.addEventListener( 'DOMContentLoaded', () => {
		initHeroSlider();
		initSearchModal();
		initMobileMenu();
		initStickyHeader();
		initReadingProgress();
		initScrollReveal();
		initNewsletter();
		initSmoothScroll();
	} );

} )();