# @corsair-dev/graphhopper

GraphHopper plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/graphhopper
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `cluster.capacity` | `graphhopper.api.cluster.capacity` | `write` | Cluster stops by capacity |
| `cluster.solution` | `graphhopper.api.cluster.solution` | `read` | Read a clustering job status |
| `geocode.search` | `graphhopper.api.geocode.search` | `read` | Geocode a place name |
| `isochrones.get` | `graphhopper.api.isochrones.get` | `read` | Count isochrone polygons for a point |
| `match.gpx` | `graphhopper.api.match.gpx` | `write` | Match a GPX track to the road network |
| `matrix.calculate` | `graphhopper.api.matrix.calculate` | `write` | Calculate a travel-time matrix from JSON |
| `matrix.get` | `graphhopper.api.matrix.get` | `read` | Calculate a travel-time matrix |
| `matrix.solution` | `graphhopper.api.matrix.solution` | `read` | Read a matrix job status |
| `matrix.submit` | `graphhopper.api.matrix.submit` | `write` | Submit an asynchronous matrix job |
| `profiles.list` | `graphhopper.api.profiles.list` | `read` | List custom routing profiles |
| `routes.get` | `graphhopper.api.routes.get` | `read` | Calculate a route |
| `routes.post` | `graphhopper.api.routes.post` | `write` | Calculate a route from a JSON request |
| `vrp.post` | `graphhopper.api.vrp.post` | `write` | Solve a vehicle routing problem |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/graphhopper

## License

Apache-2.0
