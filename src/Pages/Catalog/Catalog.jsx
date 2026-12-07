import { useEffect, useState } from "react";
import Gallery from "../../components/Gallery/Gallery";
import GalleryCategory from "../../components/GalleryCategory/GalleryCategory";
import { GalleryLoadingSkeleton, CategoriesLoadingSkeleton } from "../../components/LoadingSkeleton/LoadingSkeleton";
import { useGetGalleryQuery, useGetCategorysQuery } from "../../store/api";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import styles from "./Catalog.module.css";

const Catalog = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  const { data, error, isLoading } = useGetGalleryQuery();
  const { data: categoriesData, error: categoriesError, isLoading: categoriesIsLoading } = useGetCategorysQuery();

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (error || categoriesError) return <ErrorMessage />;

  const filteredData = selectedCategoryId
    ? {
        ...data,
        data: data?.data?.filter((item) => 
          item.categories?.some((cat) => cat.id === selectedCategoryId)
        ),
      }
    : data;

  const handleCategoryChange = (categoryId) => {
    setSelectedCategoryId(categoryId);
  };

  return (
    <>
      <>
        {/* Показываем скелетон категорий при загрузке, иначе компонент категорий */}
        {categoriesIsLoading ? (
          <CategoriesLoadingSkeleton />
        ) : (
          <GalleryCategory
            categories={categoriesData?.data}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={handleCategoryChange}
          />
        )}
        
        {/* Показываем скелетон карточек при загрузке, иначе галерею */}
        {isLoading ? (
          <GalleryLoadingSkeleton />
        ) : (
          <Gallery items={filteredData} />
        )}
      </>
      {showScrollTop && (
        <button
          className={styles.scrollTopButton}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Наверх ↑
        </button>
      )}
    </>
  );
};

export default Catalog;
