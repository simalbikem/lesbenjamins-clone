/**
 * Texts for the static information pages. Written for this project;
 * nothing is copied from the target site.
 */
export interface PolicySection {
  heading: string
  body: string
}

export interface PolicyPage {
  slug: string
  title: string
  updated: string
  sections: PolicySection[]
}

export const policies: PolicyPage[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy policy',
    updated: '2026-12-01',
    sections: [
      { heading: 'Who we are', body: 'LB Clone is a student project built for a web programming course. It is not a real store and no orders are shipped.' },
      { heading: 'What we collect', body: 'If you create an account we store your name, e-mail address, addresses, wishlist, cart, orders and reviews in Firebase. Passwords are handled by Firebase Authentication and are never visible to us.' },
      { heading: 'How we use it', body: 'Your data is used only to show your account pages and simulate orders. It is never sold or shared.' },
      { heading: 'Your rights', body: 'You can update your profile at any time and ask for your account to be deleted by contacting us.' },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Return & refund policy',
    updated: '2026-12-01',
    sections: [
      { heading: 'Return window', body: 'Items can be returned within 14 days of delivery, unworn and with tags attached.' },
      { heading: 'How to return', body: 'Start a return from the order detail page in your account. A prepaid label is shown on the next screen (simulated).' },
      { heading: 'Refunds', body: 'Refunds go back to the original payment method within 5 to 10 business days after we receive the item.' },
      { heading: 'Exchanges', body: 'To exchange a size, return the item and place a new order.' },
    ],
  },
  {
    slug: 'terms-of-service',
    title: 'Terms of service',
    updated: '2026-12-01',
    sections: [
      { heading: 'About this site', body: 'This website is an educational clone. Products, prices and stock are sample data.' },
      { heading: 'Orders', body: 'Checkout is simulated. No payment is taken and no goods are delivered.' },
      { heading: 'Accounts', body: 'You are responsible for keeping your login details safe. Test accounts may be removed at the end of the semester.' },
      { heading: 'Intellectual property', body: 'Layout ideas are inspired by a real store for learning purposes. Logos, photos and texts of that store are not used.' },
    ],
  },
  {
    slug: 'shipping-policy',
    title: 'Shipping policy',
    updated: '2026-12-01',
    sections: [
      { heading: 'Delivery times', body: 'Standard delivery takes 3 to 5 business days. Express delivery takes 1 to 2 business days.' },
      { heading: 'Costs', body: 'Standard delivery is free on orders over €100, otherwise €7.90. Express delivery costs €14.90.' },
      { heading: 'Tracking', body: 'A tracking number appears on the order detail page once the order status changes to shipped (simulated).' },
    ],
  },
]

export interface FaqItem {
  question: string
  answer: string
}

export const faqGroups: Array<{ title: string; items: FaqItem[] }> = [
  {
    title: 'Orders',
    items: [
      { question: 'Can I change my order after placing it?', answer: 'Orders can be cancelled from the order detail page while their status is pending.' },
      { question: 'Which payment methods do you accept?', answer: 'The checkout simulates card payments. No real payment is processed.' },
    ],
  },
  {
    title: 'Shipping',
    items: [
      { question: 'How long does delivery take?', answer: 'Standard delivery takes 3 to 5 business days, express 1 to 2.' },
      { question: 'Is shipping free?', answer: 'Standard shipping is free for orders over €100.' },
    ],
  },
  {
    title: 'Returns',
    items: [
      { question: 'How do I return an item?', answer: 'Go to My orders, open the order and choose "Return items".' },
      { question: 'When will I get my refund?', answer: 'Within 5 to 10 business days after the return arrives.' },
    ],
  },
  {
    title: 'Products',
    items: [
      { question: 'How do the sizes fit?', answer: 'Most pieces have a relaxed or oversized fit. Each product page has size and fit notes.' },
      { question: 'Will a sold out size come back?', answer: 'Popular sizes are restocked regularly. Add the product to your wishlist to find it quickly later.' },
    ],
  },
]
