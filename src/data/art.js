// Add your own photographs in src/assets/art and add entries to the matching
// collection's pieces array. Use the same shape as the three existing works.
import dylan from '../assets/art/dylan-retouched.webp'
import dylanThumb from '../assets/art/dylan-retouched-thumb.webp'
import hendrix from '../assets/art/hendrix-retouched.webp'
import hendrixThumb from '../assets/art/hendrix-retouched-thumb.webp'
import mercantile from '../assets/art/mercantile-retouched.webp'
import mercantileThumb from '../assets/art/mercantile-retouched-thumb.webp'

import biggie from '../assets/art/biggie-retouched.webp'
import biggieThumb from '../assets/art/biggie-retouched-thumb.webp'
import francis from '../assets/art/francis.webp'
import francisThumb from '../assets/art/francis-thumb.webp'
import marlee from '../assets/art/marlee.webp'
import marleeThumb from '../assets/art/marlee-thumb.webp'
import fronds from '../assets/art/fronds.webp'
import frondsThumb from '../assets/art/fronds-thumb.webp'

import amberMusician from '../assets/art/amber-musician-retouched.webp'
import amberMusicianThumb from '../assets/art/amber-musician-retouched-thumb.webp'
import mercantileOriginal from '../assets/art/mercantile.webp'

import selfie from '../assets/art/selfie.webp'
import deerBone from '../assets/art/deer-bone-pyrography.webp'
import deerBoneThumb from '../assets/art/deer-bone-pyrography-thumb.webp'

export const collections = [
  {
    id: 'glass',
    title: 'Glass After Hours',
    subtitle: 'Hand-engraved glass',
    pieces: [
      {
        id: 'A1',
        title: 'Bob Dylan',
        medium: 'Ruby Red Glass',
        size: '6 × 4 in.',
        image: dylan,
        thumbnail: dylanThumb,
        alt: 'Hand-engraved portrait of Bob Dylan playing guitar on ruby red glass',
        tone: 'ruby',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A2',
        title: 'Jimi Hendrix',
        medium: 'Burgundy Glass',
        size: '6 × 4 in.',
        image: hendrix,
        thumbnail: hendrixThumb,
        alt: 'Hand-engraved portrait of Jimi Hendrix playing guitar on burgundy glass',
        tone: 'burgundy',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A3',
        title: 'Jamestown Mercantile',
        medium: 'Cobalt Blue Glass',
        size: '4 × 6 in.',
        image: mercantile,
        thumbnail: mercantileThumb,
        alt: 'Hand-engraved view of the Jamestown Mercantile storefront on cobalt blue glass',
        tone: 'cobalt',
        photoNote: 'AI-retouched photograph; some lettering differs from original',
        original: mercantileOriginal,
      },
      {
        id: 'A4',
        title: 'The Notorious B.I.G.',
        medium: 'Teal Glass',
        image: biggie,
        thumbnail: biggieThumb,
        alt: 'Hand-engraved portrait of The Notorious B.I.G. wearing a crown on teal glass',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A5',
        title: 'Francis',
        medium: 'Green Glass',
        image: francis,
        thumbnail: francisThumb,
        alt: 'Hand-engraved portrait of Francis the cat on green glass',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A6',
        title: 'Marlee',
        medium: 'Teal Glass',
        image: marlee,
        thumbnail: marleeThumb,
        alt: 'Hand-engraved portrait of Marlee the dog resting on a cushion, on teal glass',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A7',
        title: 'Fern Fronds',
        medium: 'Green Glass Tumblers',
        image: fronds,
        thumbnail: frondsThumb,
        alt: 'Pair of green glass tumblers with hand-engraved fern fronds',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A8',
        title: 'Amber Acoustic Portrait',
        medium: 'Amber Glass',
        image: amberMusician,
        thumbnail: amberMusicianThumb,
        alt: 'Hand-engraved portrait of a musician playing an acoustic guitar at a microphone on amber glass',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
      {
        id: 'A9',
        title: 'Self-Portrait',
        medium: 'Blue Glass',
        image: selfie,
        thumbnail: selfie,
        alt: 'Hand-engraved self-portrait on blue glass, wearing a protective respirator',
        tone: 'cobalt',
      },
    ],
  },
  {
    id: 'pyrography',
    title: 'Pyrography by Candlelight',
    subtitle: 'Wood · Bone · Fire',
    pieces: [
      {
        id: 'B1',
        title: 'From Bone to Buck',
        medium: 'Hand-burned pyrography on natural bone',
        image: deerBone,
        thumbnail: deerBoneThumb,
        alt: 'Hand-burned portrait of a deer with antlers on an ivory-colored bone',
        tone: 'neutral',
        photoNote: 'AI-retouched photograph',
      },
    ],
  },
  {
    id: 'unconventional',
    title: 'Unconventional Under the Moon',
    subtitle: 'Mixed media · Experiments · Everything else',
    pieces: [],
  },
]
