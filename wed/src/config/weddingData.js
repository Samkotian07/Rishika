import groomUrl from '../assets/groom.glb?url'
import brideUrl from '../assets/bride.glb?url'
import roseUrl from '../assets/roses/Preserved Burgundy Rose.jpg'
import sprayUrl from '../assets/roses/3flowers.jpg'
import flowersUrl from '../assets/roses/Fluid flowers.jpg'

export const MODEL_URLS = { groom: groomUrl, bride: brideUrl }
export const MODEL_CONFIG = {
  // Deliberately close, like a joined-hands dance pose rather than two separate portraits.
  groom: { position: [0.31, 0, 0], scale: 1, rotationY: -0.22, targetHeight: 1.8 },
  // Grounded at y = 0 so her hem shares the floor plane while her raised hand meets his at handPivot.
  bride: { position: [-0.23, 0, 0], scale: 1, rotationY: 0.24, targetHeight: 1.74, handPivot: [-0.08, 1.74, -0.02] },
}
export const CAMERA_CHOREOGRAPHY = {
  start: { position: [-0.04, 1.02, 3.45], target: [-0.04, 0.9, 0] },
  coupleFrame: { position: [-0.04, 1.02, 3.45], target: [-0.04, 0.9, 0] },
}
export const ROSE_ASSETS = {
  rose: { src: roseUrl, alt: 'Burgundy rose accent' }, spray: { src: sprayUrl, alt: 'Floral accent' }, flowers: { src: flowersUrl, alt: 'Floral accent' },
}
export const WEDDING_DATA = {
  invocations: ['|| Shree Gopalakrishna Prasanna ||', '|| Shree Bhagavathi Prasanna ||'],
  hosts: 'Smt. K. Chandrakala & Sri. K. Dinakara, Aishwarya Nilaya, Behind Nithyananda Matt, Kumbla. Mob: 9449594428',
  bride: 'Chi. Sou: CA Rishika. K (N/o. Late Sri. Damodar B.M., Angadipadav, Hosangady)',
  groom: 'Chi. Srijith. B (S/o. (Late) Jayarama B, Badiadka | N/o. Radhakrishna Soorambail)',
  heroNames: 'Srijith & Rishika', monogram: 'S & R', date: 'Sunday, 07 February 2027 (120 Dhanu 13)',
  countdownTargetISO: '2027-02-07T11:00:00+05:30', muhurtham: '11:00 AM to 12:20 PM, Mesha Lagnam (IST)',
  venue: 'Alliance Convention Hall, Seethangoli',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Alliance+Convention+Hall%2C+Seethangoli',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Alliance%20Convention%20Hall%2C%20Seethangoli&z=14&output=embed',
  blessingNote: 'Presents in Blessings only', bestCompliments: 'Nishmitha & Sooraj Kumbla, Relatives & Friends',
  rsvpEndpoint: import.meta.env.VITE_RSVP_ENDPOINT || '',
  events: [{ id: 'haldi', title: 'Haldi Ceremony', dressCode: 'Mustard Yellow', color: '#E1AD01' }, { id: 'muhurtham', title: 'Muhurtham', time: '11:00 AM to 12:20 PM, Mesha Lagnam (IST)' }],
}
