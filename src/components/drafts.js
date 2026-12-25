// Made-up examples for the hero. The third one has a block: the system refuses to send it.
export const DRAFTS = [
  {
    kind: 'Reply to an enquiry',
    title: 'Hi Dana, thanks for your message.',
    body: 'You asked about bookings for your salon. Would a short call on Thursday work?',
    checks: ['Dana asked us to get in touch', '6 of 10 emails used today'],
  },
  {
    kind: 'LinkedIn post',
    title: 'Your phone rings while you are on a ladder.',
    body: 'Three ways small crews can keep every enquiry without stopping work.',
    checks: ['Matches your brand voice', 'No claims that need proof'],
  },
  {
    kind: 'First email',
    title: 'Hello Example Builders',
    body: 'We help building firms answer estimate requests faster.',
    checks: ['Company and role checked'],
    block: 'No recorded reason to contact them',
  },
]
