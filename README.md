# Gianna's Bracelets - E-commerce Website

A beautiful, modern e-commerce website for Gianna's handmade bracelet business, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Beautiful Design**: Kid-friendly, colorful, and modern UI with pastel color palette
- 🛍️ **Shopify Integration**: Seamless Shopify Buy Button integration for secure checkout
- 📱 **Mobile Responsive**: Fully responsive design that works on all devices
- ✨ **Magical Animations**: Subtle animations and sparkle effects
- 🎯 **Product Gallery**: Browse 30+ handmade bracelets with filtering options
- 📖 **About Page**: Learn about Gianna's story and mission
- 🔒 **Safe & Secure**: Shopify handles all payment processing (PCI compliant)

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **E-commerce**: Shopify Buy Button
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn
- Shopify store with products set up

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd giannas-bracelets
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Edit `.env.local` and add your Shopify store URL:
```
NEXT_PUBLIC_SHOPIFY_STORE_URL=your-store.myshopify.com
```

5. Update product data:
   - Edit `lib/products.ts` and replace `YOUR_SHOPIFY_PRODUCT_ID_X` with actual Shopify product IDs
   - Add product images to `public/images/` directory

6. Run the development server:
```bash
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000) in your browser

## Shopify Setup

1. **Create Products in Shopify**:
   - Log in to your Shopify admin
   - Create products for each bracelet
   - Note down the product IDs

2. **Get Product IDs**:
   - Product IDs can be found in the Shopify admin URL: `/admin/products/PRODUCT_ID`
   - Or use the Shopify API to fetch product IDs

3. **Update Product Data**:
   - Open `lib/products.ts`
   - Replace `YOUR_SHOPIFY_PRODUCT_ID_X` with actual product IDs
   - Update product images, names, descriptions, and prices

4. **Test Buy Buttons**:
   - Ensure Shopify Buy Button is enabled in your store settings
   - Test the checkout flow

## Project Structure

```
giannas-bracelets/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── shop/
│   │   └── page.tsx        # Shop page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── globals.css         # Global styles
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Footer.tsx          # Footer
│   ├── Hero.tsx            # Homepage hero
│   ├── ProductCard.tsx     # Product card component
│   ├── ShopifyBuyButton.tsx # Shopify integration
│   └── SparkleEffect.tsx   # Decorative sparkles
├── lib/
│   ├── products.ts         # Product data
│   └── shopify.ts          # Shopify utilities
└── public/
    └── images/             # Product images
```

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette.

### Fonts
The project uses Google Fonts (Poppins and Quicksand). To change fonts, update:
- `app/globals.css` - Import new fonts
- `tailwind.config.ts` - Update font families

### Products
Add or modify products in `lib/products.ts`. Each product needs:
- Unique ID
- Name and description
- Price
- Image path
- Shopify product ID
- Optional: color theme, charm, personalized flags

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SHOPIFY_STORE_URL`
4. Deploy!

The site will be live at `your-project.vercel.app`

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- etc.

## Adding Product Images

1. Add images to `public/images/` directory
2. Name them according to the product (e.g., `lucky-bracelet.jpg`)
3. Update the `image` field in `lib/products.ts` to match the filename

Recommended image specs:
- Format: JPG or WebP
- Size: 800x800px or larger (square)
- Optimize images before uploading

## Support

For questions or custom orders, contact: hello@giannasbracelets.com

## License

© 2024 Gianna's Bracelets. All rights reserved.
