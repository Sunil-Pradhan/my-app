import ContentsFilter from '@products/ContentsFilter';
import SearchBar from '@products/SearchBar';
import ContentsList from '@products/ContentsList';
import URLSyncProvider from '@products/URLSyncProvider';


export default function Home() {
  return (
    // This handle URL synchronization
    <URLSyncProvider>
      <div className="min-h-screen bg-[#1a191f] pt-24 pb-8">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* Vertical layout for search and filter */}
          <div className="mb-8">
            {/* Search Bar */}
            <div className="mb-4">
              <SearchBar />
            </div>

            {/* Filter */}
            <div>
              <ContentsFilter />
            </div>
          </div>

          {/* Contents List */}
          <ContentsList />
        </div>
      </div>
    </URLSyncProvider>
  );
}
