<?php
declare(strict_types=1);

final class DataStore
{
    private string $dataDir;

    public function __construct(?string $dataDir = null)
    {
        $this->dataDir = $dataDir ?? dirname(__DIR__) . '/data';
    }

    /** @return array<int, array<string, mixed>> */
    public function all(string $collection): array
    {
        $file = $this->dataDir . '/' . $collection . '.json';
        if (!is_file($file)) {
            return [];
        }
        $decoded = json_decode((string) file_get_contents($file), true);
        return is_array($decoded) ? $decoded : [];
    }

    /** @return array<string, mixed>|null */
    public function findBySlug(string $collection, string $slug): ?array
    {
        foreach ($this->all($collection) as $item) {
            if (($item['slug'] ?? null) === $slug) {
                return $item;
            }
        }
        return null;
    }

    /**
     * A collection with full detail merged in from data/<subdir>/<slug>.json,
     * mirroring how the history app merges chapters into eras.
     * Topics merge data/chapters/<slug>.json as 'chapter';
     * cases merge data/cases/<slug>.json as 'detail'.
     *
     * @return array<int, array<string, mixed>>
     */
    public function withDetail(string $collection, string $subdir, string $key): array
    {
        return array_map(function (array $item) use ($subdir, $key): array {
            $file = $this->dataDir . '/' . $subdir . '/' . ($item['slug'] ?? '') . '.json';
            if (is_file($file)) {
                $detail = json_decode((string) file_get_contents($file), true);
                if (is_array($detail)) {
                    $item[$key] = $detail;
                }
            }
            return $item;
        }, $this->all($collection));
    }

    /** @return array<int, array<string, mixed>> */
    public function topics(): array
    {
        return $this->withDetail('topics', 'chapters', 'chapter');
    }

    /** @return array<int, array<string, mixed>> */
    public function cases(): array
    {
        return $this->withDetail('cases', 'cases', 'detail');
    }

    /** @return array<string, mixed>|null */
    public function countryByCode(string $code): ?array
    {
        foreach ($this->all('countries') as $country) {
            if (($country['code'] ?? null) === $code) {
                return $country;
            }
        }
        return null;
    }
}
