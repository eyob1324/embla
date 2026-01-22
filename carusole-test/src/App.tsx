import { useCallback, useEffect, useState, useMemo } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import './App.css'

type PropType = {
  slides: React.ReactNode[]
}

const Carousel = ({ slides }: PropType) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    
    const updateScrollSnaps = () => {
      const snaps = emblaApi.scrollSnapList()
      setScrollSnaps(snaps)
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }
    
    // Initial update
    updateScrollSnaps()
    
    // Listen to events
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', updateScrollSnaps)
    
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', updateScrollSnaps)
    }
  }, [emblaApi, onSelect])

  // Reinitialize when slides change
  useEffect(() => {
    if (!emblaApi) return
    // Use requestAnimationFrame to ensure DOM is fully updated
    const frameId = requestAnimationFrame(() => {
      emblaApi.reInit()
      const newScrollSnaps = emblaApi.scrollSnapList()
      setScrollSnaps(newScrollSnaps)
      setSelectedIndex(emblaApi.selectedScrollSnap())
    })
    
    return () => cancelAnimationFrame(frameId)
  }, [emblaApi, slides.length])

  return (
    <div className="carousel-container">
      <button
        className="carousel-button carousel-button--prev"
        onClick={scrollPrev}
        disabled={selectedIndex === 0}
        aria-label="Previous slide"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.5 9L4.5 6L7.5 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </button>

      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {slides.map((slide, index) => (
            <div className="embla__slide" key={`slide-${index}`}>
              {slide}
            </div>
          ))}
        </div>
      </div>

      <button
        className="carousel-button carousel-button--next"
        onClick={scrollNext}
        disabled={selectedIndex === scrollSnaps.length - 1}
        aria-label="Next slide"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 9L7.5 6L4.5 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </button>

      <div className="carousel-dots">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === selectedIndex ? 'carousel-dot--active' : ''}`}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function App() {
  const slides = useMemo(() => [
    <div className="slide-content">
      <div className="instructions">
        <p>
          To connect your policies to your Manulife ID, enter the information
          the same way it appears on your policy document. Examples:
        </p>
      </div>

      <div className="policy-statement">
        <div className="policy-header">Your Family Term Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>John Doe</div>
            <div>123 Manulife Rd.</div>
            <div>Toronto ON</div>
            <div>A1A 1A1</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 1234567</div>
            <div>Product: Family Term</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: JOHN DOE & JANE DOE
            </div>
            <div>Person insured by this policy: JANE DOE</div>
          </div>
        </div>
        <hr className="policy-divider" />
        <div className="question-section">
          <div className="question">Does your policy have more than 1 owner?</div>
          <div className="question-instructions">
            <div>If the policy owner names appear:</div>
            <ul>
              <li>On separate lines, enter your name only (e.g., John Doe).</li>
              <li>
                Together on 1 line, enter the names as they appear (e.g., John
                Doe & Jane Doe).
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>This is the second slide of the carousel.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Example Policy Statement 2</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Jane Smith</div>
            <div>456 Insurance Ave.</div>
            <div>Vancouver BC</div>
            <div>B2B 2B2</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 7654321</div>
            <div>Product: Term Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: JANE SMITH
            </div>
            <div>Person insured by this policy: JANE SMITH</div>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 3: Additional policy information example.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Universal Life Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Robert Johnson</div>
            <div>789 Coverage St.</div>
            <div>Montreal QC</div>
            <div>C3C 3C3</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 9876543</div>
            <div>Product: Universal Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: ROBERT JOHNSON
            </div>
            <div>Person insured by this policy: ROBERT JOHNSON</div>
          </div>
        </div>
      </div>
      <div className="question-section">
        <div className="question">Need help finding your policy number?</div>
        <div className="question-instructions">
          <div>Your policy number can be found:</div>
          <ul>
            <li>On your policy statement document</li>
            <li>In the top right corner of your policy documents</li>
            <li>On your insurance card if applicable</li>
          </ul>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 4: Joint policy ownership example.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Joint Term Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Michael Brown</div>
            <div>321 Assurance Blvd.</div>
            <div>Calgary AB</div>
            <div>D4D 4D4</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 4567890</div>
            <div>Product: Joint Term</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: MICHAEL BROWN & SARAH BROWN
            </div>
            <div>Person insured by this policy: MICHAEL BROWN & SARAH BROWN</div>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 5: Final example slide for testing navigation.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Whole Life Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Emily Davis</div>
            <div>654 Protection Way</div>
            <div>Ottawa ON</div>
            <div>E5E 5E5</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 1122334</div>
            <div>Product: Whole Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: EMILY DAVIS
            </div>
            <div>Person insured by this policy: EMILY DAVIS</div>
          </div>
        </div>
      </div>
      <div className="question-section">
        <div className="question">All set?</div>
        <div className="question-instructions">
          <div>You can now proceed to connect your policies using the information from your policy documents.</div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 6: Testing carousel navigation with more slides.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Term Life Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>David Wilson</div>
            <div>987 Security Lane</div>
            <div>Edmonton AB</div>
            <div>F6F 6F6</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 5566778</div>
            <div>Product: Term Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: DAVID WILSON
            </div>
            <div>Person insured by this policy: DAVID WILSON</div>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 7: Another example for testing purposes.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Variable Life Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Lisa Anderson</div>
            <div>147 Premium Drive</div>
            <div>Winnipeg MB</div>
            <div>G7G 7G7</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 3344556</div>
            <div>Product: Variable Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: LISA ANDERSON
            </div>
            <div>Person insured by this policy: LISA ANDERSON</div>
          </div>
        </div>
      </div>
      <div className="question-section">
        <div className="question">Having trouble connecting?</div>
        <div className="question-instructions">
          <div>Make sure you're entering the information exactly as it appears on your policy document, including spacing and punctuation.</div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 8: More carousel testing content.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Indexed Universal Life Policy</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>James Taylor</div>
            <div>258 Benefit Road</div>
            <div>Halifax NS</div>
            <div>H8H 8H8</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 7788990</div>
            <div>Product: Indexed Universal Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: JAMES TAYLOR & MARY TAYLOR
            </div>
            <div>Person insured by this policy: JAMES TAYLOR</div>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 9: Testing navigation with additional slides.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Group Life Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Patricia Martinez</div>
            <div>369 Coverage Court</div>
            <div>Quebec City QC</div>
            <div>I9I 9I9</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 2233445</div>
            <div>Product: Group Life</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: PATRICIA MARTINEZ
            </div>
            <div>Person insured by this policy: PATRICIA MARTINEZ</div>
          </div>
        </div>
      </div>
    </div>,
    <div className="slide-content">
      <div className="instructions">
        <p>Slide 10: Final testing slide for carousel functionality.</p>
      </div>
      <div className="policy-statement">
        <div className="policy-header">Convertible Term Policy Statement</div>
        <div className="policy-body">
          <div className="policy-address">
            <div>Christopher Lee</div>
            <div>741 Policy Place</div>
            <div>Saskatoon SK</div>
            <div>J0J 0J0</div>
          </div>
          <div className="policy-details">
            <div>Date prepared: Month DD, YYYY</div>
            <div>Policy number: 6677889</div>
            <div>Product: Convertible Term</div>
            <div>This is a life insurance policy.</div>
            <div className="policy-owner">
              <span className="bullet">•</span> Policy owner: CHRISTOPHER LEE
            </div>
            <div>Person insured by this policy: CHRISTOPHER LEE</div>
          </div>
        </div>
      </div>
      <div className="question-section">
        <div className="question">Ready to proceed?</div>
        <div className="question-instructions">
          <div>You've reviewed all the examples. You can now navigate through all slides using the previous/next buttons or the dot indicators below.</div>
        </div>
      </div>
    </div>,
  ], [])

  return (
    <div className="app">
      <Carousel slides={slides} />
    </div>
  )
}

export default App
