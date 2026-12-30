import LatestPosts from "@/components/home/latest-posts";
import PopularPosts from "@/components/home/PopularPosts";
import TopCategories from "@/components/home/TopCategories";
import { Nav } from "@/components/Nav";
import PageContainer from "@/components/PageContainer";

export default function Home() {
  return (
    <PageContainer>
      <>
        <Nav />
        <main className="flex flex-col items-center justify-evenly mt-16 px-4 sm:px-0 md:flex-row md:items-start gap-10">
          <div className="w-full md:w-auto">
            <LatestPosts />
          </div>
          <div className="w-full md:w-[340px] lg:w-[380px] md:pl-4 shrink-0">
            <div>
              <section className="font-semibold mb-4 text-lg text-foreground">
                Posts category
              </section>
              <TopCategories />
            </div>
            <div className="sticky mt-10 top-6">
              <section className="font-semibold mb-4 text-lg text-foreground">
                Popular Posts
              </section>
              <PopularPosts />
            </div>
          </div>
        </main>
      </>
    </PageContainer>
  );
}
