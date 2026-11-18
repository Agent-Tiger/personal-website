import { useInView } from '../hooks/useInView'
import Scramble from './Scramble'

/* A titled block that fades in, and decodes its title, when scrolled into view. */
export default function Section({ id, title, children }) {
  const [ref, inView] = useInView()
  return (
    <section id={id} ref={ref} className={`section ${inView ? 'in' : ''}`}>
      {title && (
        <h2 className="section-title">
          <span className="prompt">$</span> <Scramble text={title} run={inView} hover />
        </h2>
      )}
      {children}
    </section>
  )
}
