import {
  CURATED_PUBLIC_RESOURCES,
  mergeWithCuratedResources,
} from '../curatedResources';
import {
  buildProfessionalSlug,
  sanitizeUrl,
  validateProfessionalSubmission,
} from '../professionalSubmission';
import type { ResourceDoc } from '../getAllResources';

describe('curatedResources', () => {
  test('contains verified helplines, therapy directories, NGOs, books, and communities', () => {
    const types = new Set(CURATED_PUBLIC_RESOURCES.map((r) => r.type));
    expect(types.has('HELPLINE')).toBe(true);
    expect(types.has('THERAPY_DIRECTORY')).toBe(true);
    expect(types.has('NGO')).toBe(true);
    expect(types.has('BOOK')).toBe(true);
    expect(types.has('EDUCATIONAL_SITE')).toBe(true);
    expect(types.has('COMMUNITY')).toBe(true);
    expect(CURATED_PUBLIC_RESOURCES.length).toBeGreaterThanOrEqual(20);
  });

  test('mergeWithCuratedResources deduplicates by URL and preserves MongoDB priority', () => {
    const dbItem: ResourceDoc = {
      _id: 'mongo-telemanas-1',
      type: 'HELPLINE',
      title: 'Tele-MANAS Custom DB Title',
      description: 'Updated from CMS',
      url: 'https://telemanas.mohfw.gov.in',
      phone: '14416',
      region: 'All India',
      languages: ['Hindi'],
      tags: ['crisis'],
      isFeatured: true,
      createdAt: '2026-02-01T00:00:00.000Z',
      updatedAt: '2026-02-01T00:00:00.000Z',
    };

    const merged = mergeWithCuratedResources([dbItem]);
    const teleMatches = merged.filter((r) => (r.url || '').includes('telemanas.mohfw.gov.in'));
    expect(teleMatches).toHaveLength(1);
    expect(teleMatches[0]._id).toBe('mongo-telemanas-1');
    expect(merged.length).toBe(CURATED_PUBLIC_RESOURCES.length);
  });
});

describe('professionalSubmission', () => {
  const validInput = {
    type: 'INDIVIDUAL',
    name: 'Dr. Meera Joshi',
    designation: 'CLINICAL_PSYCHOLOGIST',
    about:
      'Trauma-informed clinical psychologist working with adults navigating childhood emotional neglect, CPTSD, and relational boundaries.',
    city: 'Pune',
    state: 'Maharashtra',
    modeOfDelivery: 'BOTH',
    specializations: ['CPTSD', 'TRAUMA', 'EMDR'],
    specializationOther: 'IFS, Polyvagal-Informed',
    languages: ['English', 'Hindi', 'Marathi'],
    degree: 'M.Phil Clinical Psychology',
    licenseNumber: 'A54321',
    licenseIssuingAuthority: 'RCI',
    experienceYears: '6',
    sessionFeeAmount: '1500',
    sessionFeeNotes: 'Sliding scale available for students',
    website: 'meerajoshi.in',
    email: 'MEERA@example.com',
    consentPublicListing: true,
    consentCommunityDisclaimer: true,
  };

  test('validates and normalizes a complete practitioner submission as DRAFT', () => {
    const res = validateProfessionalSubmission(validInput);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.data.status).toBe('DRAFT');
    expect(res.data.verified).toBe(false);
    expect(res.data.featured).toBe(false);
    expect(res.data.contact.website).toBe('https://meerajoshi.in/');
    expect(res.data.contact.email).toBe('meera@example.com');
    expect(res.data.slug).toBe('dr-meera-joshi-pune');
    expect(res.data.tags).toContain('sliding-scale');
    expect(res.data.specializationOther).toEqual(['IFS', 'Polyvagal-Informed']);
  });

  test('requires both consent checkboxes', () => {
    const res = validateProfessionalSubmission({
      ...validInput,
      consentCommunityDisclaimer: false,
    });
    expect(res.ok).toBe(false);
  });

  test('flags honeypot submissions as spam', () => {
    const res = validateProfessionalSubmission({
      ...validInput,
      websiteHoneypot: 'http://spam.example.com',
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.isSpam).toBe(true);
    }
  });

  test('rejects javascript: URLs in sanitizeUrl', () => {
    expect(sanitizeUrl('javascript:alert(1)')).toBeUndefined();
    expect(sanitizeUrl('https://alternativestory.in')).toBe('https://alternativestory.in/');
  });

  test('builds clean URL slugs', () => {
    expect(buildProfessionalSlug('Dr. A. K. Sharma', 'New Delhi')).toBe('dr-a-k-sharma-new-delhi');
  });
});
