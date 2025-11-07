# Setup Guide for Gianna's Bracelets Website

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   - Copy `.env.local.example` to `.env.local`
   - Add your Shopify store URL: `NEXT_PUBLIC_SHOPIFY_STORE_URL=your-store.myshopify.com`

3. **Set Up Shopify Products**
   - Create products in your Shopify admin
   - Get product IDs (found in product URL: `/admin/products/PRODUCT_ID`)
   - Update `lib/products.ts` with real product IDs

4. **Add Product Images**
   - Add images to `public/images/` directory
   - Update image paths in `lib/products.ts`

5. **Run Development Server**
   ```bash
   npm run dev
   ```

## Shopify Buy Button Setup

### Option 1: Using Shopify Buy Button (Recommended)

1. In Shopify Admin, go to **Settings > Apps and sales channels**
2. Enable **Buy Button** if not already enabled
3. Create a Buy Button for each product
4. Copy the product IDs from the Buy Button code
5. Update `lib/products.ts` with these IDs

### Option 2: Using Product Handles

If you prefer using product handles (URL slugs):
1. Use product handles instead of IDs
2. Update `ShopifyBuyButton` component to use handles
3. The fallback link will use: `https://your-store.myshopify.com/products/product-handle`

## Product Data Structure

Each product in `lib/products.ts` needs:
- `id`: Unique identifier (string)
- `name`: Product name
- `description`: Product description
- `price`: Price as string (e.g., "$12.99")
- `image`: Path to image in `public/images/`
- `shopifyProductId`: Shopify product ID or handle
- `colorTheme`: Optional color theme
- `hasCharm`: Boolean for charm indicator
- `isPersonalized`: Boolean for personalized indicator

## Customization

### Colors
Edit `tailwind.config.ts` to change the color palette.

### Fonts
- Current: Poppins (headings) and Quicksand (body)
- Change in `app/globals.css` and `tailwind.config.ts`

### Content
- Homepage: `app/page.tsx`
- Shop page: `app/shop/page.tsx`
- About page: `app/about/page.tsx`
- Footer: `components/Footer.tsx`

## Deployment to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable: `NEXT_PUBLIC_SHOPIFY_STORE_URL`
4. Deploy!

The site will be live automatically.

## Troubleshooting

### Buy Buttons Not Working
- Check that Shopify Buy Button is enabled in your store
- Verify product IDs are correct
- Check browser console for errors
- Ensure `NEXT_PUBLIC_SHOPIFY_STORE_URL` is set correctly

### Images Not Showing
- Verify images are in `public/images/` directory
- Check image paths match in `lib/products.ts`
- Ensure image filenames match exactly (case-sensitive)

### Build Errors
- Run `npm install` to ensure all dependencies are installed
- Check TypeScript errors: `npm run build`
- Verify all imports are correct

## Support

For questions, email: hello@giannasbracelets.com

