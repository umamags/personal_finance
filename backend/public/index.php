<?php
declare(strict_types=1);

require dirname(__DIR__) . '/src/DataStore.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(mixed $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode(['data' => $data], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 404): never
{
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

$store = new DataStore();
// When the API is served from a sub-folder (e.g. /personal_finance/backend/public/api/site),
// REQUEST_URI still carries that folder. Strip the script's folder so routes match at any base path.
$requestPath = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$scriptDir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');
if ($scriptDir !== '' && str_starts_with($requestPath, $scriptDir . '/')) {
    $requestPath = substr($requestPath, strlen($scriptDir));
}
$path = '/' . trim($requestPath, '/');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    fail('Method not allowed', 405);
}

switch (true) {
    case $path === '/' || $path === '/api' || $path === '/api/health':
        respond([
            'status' => 'ok',
            'service' => 'personal-finance-api',
            'endpoints' => [
                '/api/site',
                '/api/stages',
                '/api/stages/{slug}',
                '/api/topics',
                '/api/topics/{slug}',
                '/api/cases',
                '/api/cases/{slug}',
                '/api/calculators',
                '/api/countries',
                '/api/countries/{us|india}',
                '/api/search?q=gold',
            ],
        ]);

    case $path === '/api/site':
        respond([
            'stages' => $store->all('stages'),
            'topics' => $store->topics(),
            'cases' => $store->cases(),
            'calculators' => $store->all('calculators'),
            'countries' => $store->all('countries'),
        ]);

    case $path === '/api/stages':
        respond($store->all('stages'));

    case (bool) preg_match('#^/api/stages/([a-z0-9-]+)$#', $path, $m):
        $stage = $store->findBySlug('stages', $m[1]);
        $stage === null ? fail('Stage not found') : respond($stage);

    case $path === '/api/topics':
        respond($store->topics());

    case (bool) preg_match('#^/api/topics/([a-z0-9-]+)$#', $path, $m):
        $topic = null;
        foreach ($store->topics() as $t) {
            if (($t['slug'] ?? null) === $m[1]) {
                $topic = $t;
                break;
            }
        }
        $topic === null ? fail('Topic not found') : respond($topic);

    case $path === '/api/cases':
        respond($store->cases());

    case (bool) preg_match('#^/api/cases/([a-z0-9-]+)$#', $path, $m):
        $case = null;
        foreach ($store->cases() as $c) {
            if (($c['slug'] ?? null) === $m[1]) {
                $case = $c;
                break;
            }
        }
        $case === null ? fail('Case not found') : respond($case);

    case $path === '/api/calculators':
        respond($store->all('calculators'));

    case $path === '/api/countries':
        respond($store->all('countries'));

    case (bool) preg_match('#^/api/countries/([a-z]+)$#', $path, $m):
        $country = $store->countryByCode($m[1]);
        $country === null ? fail('Country not found') : respond($country);

    case $path === '/api/search':
        $q = strtolower(trim((string) ($_GET['q'] ?? '')));
        if ($q === '') {
            fail('Missing query parameter q', 400);
        }
        $matches = static fn (array $item): bool =>
            str_contains(strtolower((string) json_encode($item)), $q);
        respond([
            'stages' => array_values(array_filter($store->all('stages'), $matches)),
            'topics' => array_values(array_filter($store->topics(), $matches)),
            'cases' => array_values(array_filter($store->cases(), $matches)),
            'countries' => array_values(array_filter($store->all('countries'), $matches)),
        ]);

    default:
        fail('Not found');
}
