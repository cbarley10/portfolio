import useInView from './useInView'
import baileyCar from '../assets/photos/bailey-car.jpg'
import baileyDaily from '../assets/photos/bailey-daily.jpg'
import baileyFriends from '../assets/photos/bailey-friends.jpg'
import gwEight from '../assets/photos/gw-eight.jpg'
import gwTeam from '../assets/photos/gw-team.jpg'
import lacrosse from '../assets/photos/lacrosse.jpg'

const SHOTS = [
  {
    src: baileyCar,
    alt: 'Connor and his dog Bailey in the car',
    caption: 'Ride home with Bailey. One of us was thrilled.',
    cls: 'tall',
  },
  {
    src: gwEight,
    alt: 'GW varsity eight rowing, Connor coxing',
    caption: "Calling a race for the GW varsity eight. I'm the one facing the right way.",
    cls: 'wide',
  },
  {
    src: baileyDaily,
    alt: 'Connor holding Bailey outside The Daily in Boston',
    caption: 'Bailey making friends through the window.',
    cls: '',
  },
  {
    src: lacrosse,
    alt: "St. Andrew's lacrosse team group photo",
    caption: "The St. Andrew's lacrosse squad from my teaching fellow year.",
    cls: '',
  },
  {
    src: gwTeam,
    alt: 'GW rowing teammates after a race',
    caption: 'GW rowing, post-race. Peak sock game.',
    cls: '',
  },
  {
    src: baileyFriends,
    alt: 'Friends giving Bailey belly rubs on a lawn',
    caption: 'Belly rubs are a team sport.',
    cls: '',
  },
]

function Shot({ shot }) {
  const [ref, visible] = useInView(0.1)
  return (
    <figure ref={ref} className={`shot ${shot.cls} ${visible ? 'visible' : ''}`}>
      <img src={shot.src} alt={shot.alt} loading="lazy" />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  )
}

export default function Gallery() {
  return (
    <section id="photos">
      <div className="wrap">
        <div className="section-kicker">Film Roll</div>
        <h2>Proof I go outside.</h2>
        <p className="section-intro">
          Mostly Bailey, some boats, one lacrosse team. Hover (or tap) for the story.
        </p>
        <div className="gallery">
          {SHOTS.map((s) => (
            <Shot key={s.src} shot={s} />
          ))}
        </div>
      </div>
    </section>
  )
}
