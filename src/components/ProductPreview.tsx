import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  {
    id: 1,
    name: "Dusty Rose Hijab",
    image: product1,
    category: "Hijab Collection",
  },
  {
    id: 2,
    name: "Midnight Elegance Abaya",
    image: product2,
    category: "Abaya Collection",
  },
  {
    id: 3,
    name: "Silk Cream Hijab",
    image: product3,
    category: "Hijab Collection",
  },
  {
    id: 4,
    name: "Golden Embroidered Abaya",
    image: product4,
    category: "Abaya Collection",
  },
  {
    id: 5,
    name: "Blush Pink Hijab",
    image: product5,
    category: "Hijab Collection",
  },
  {
    id: 6,
    name: "Camel Luxe Abaya",
    image: product6,
    category: "Abaya Collection",
  },
];

export const ProductPreview = () => {
  return (
    <section className="py-20 px-4 md:py-32 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-16 text-center fade-in-up">
          <h2 id="collection" className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl text-primary scroll-mt-20">
            Our Collection
          </h2>
          <p className="text-lg text-muted-foreground md:text-xl">
            A glimpse of timeless elegance
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group hover-lift fade-in-up rounded-lg bg-card overflow-hidden shadow-md"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 text-center">
                <p className="mb-2 text-sm font-medium text-accent uppercase tracking-wider">
                  {product.category}
                </p>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground italic">
                  Coming Soon
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
