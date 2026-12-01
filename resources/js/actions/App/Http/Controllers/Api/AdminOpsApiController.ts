import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/admin/luggage-services'
 */
const luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.url(options),
    method: 'post',
})

luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.definition = {
    methods: ["post"],
    url: '/admin/luggage-services',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/admin/luggage-services'
 */
luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.url = (options?: RouteQueryOptions) => {
    return luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/admin/luggage-services'
 */
luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/admin/luggage-services'
 */
    const luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/admin/luggage-services'
 */
        luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.url(options),
            method: 'post',
        })
    
    luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8.form = luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/api/admin/luggage-services'
 */
const luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.url(options),
    method: 'post',
})

luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.definition = {
    methods: ["post"],
    url: '/api/admin/luggage-services',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/api/admin/luggage-services'
 */
luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.url = (options?: RouteQueryOptions) => {
    return luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/api/admin/luggage-services'
 */
luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/api/admin/luggage-services'
 */
    const luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:929
 * @route '/api/admin/luggage-services'
 */
        luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.url(options),
            method: 'post',
        })
    
    luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1.form = luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `luggageServicesSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const luggageServicesSave = {
    '/admin/luggage-services': luggageServicesSave03ed0b59e72c52047adde5a9ffc3d0b8,
    '/api/admin/luggage-services': luggageServicesSave6db5694ad8abe6f2257b40f179db5fe1,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/admin/luggage-services/{id}'
 */
const luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.url(args, options),
    method: 'delete',
})

luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.definition = {
    methods: ["delete"],
    url: '/admin/luggage-services/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/admin/luggage-services/{id}'
 */
luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/admin/luggage-services/{id}'
 */
luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/admin/luggage-services/{id}'
 */
    const luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/admin/luggage-services/{id}'
 */
        luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238.form = luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/api/admin/luggage-services/{id}'
 */
const luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.url(args, options),
    method: 'delete',
})

luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.definition = {
    methods: ["delete"],
    url: '/api/admin/luggage-services/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/api/admin/luggage-services/{id}'
 */
luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/api/admin/luggage-services/{id}'
 */
luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/api/admin/luggage-services/{id}'
 */
    const luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:992
 * @route '/api/admin/luggage-services/{id}'
 */
        luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41.form = luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesDelete, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `luggageServicesDelete['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const luggageServicesDelete = {
    '/admin/luggage-services/{id}': luggageServicesDelete007c57ab9c708a4fbaf65ba32ac77238,
    '/api/admin/luggage-services/{id}': luggageServicesDelete2001c7d4468f3a3ddfe2bcd62636ef41,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/admin/routes'
 */
const routesSave260709a2994b5885663c3ed896eb49e4 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: routesSave260709a2994b5885663c3ed896eb49e4.url(options),
    method: 'post',
})

routesSave260709a2994b5885663c3ed896eb49e4.definition = {
    methods: ["post"],
    url: '/admin/routes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/admin/routes'
 */
routesSave260709a2994b5885663c3ed896eb49e4.url = (options?: RouteQueryOptions) => {
    return routesSave260709a2994b5885663c3ed896eb49e4.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/admin/routes'
 */
routesSave260709a2994b5885663c3ed896eb49e4.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: routesSave260709a2994b5885663c3ed896eb49e4.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/admin/routes'
 */
    const routesSave260709a2994b5885663c3ed896eb49e4Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: routesSave260709a2994b5885663c3ed896eb49e4.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/admin/routes'
 */
        routesSave260709a2994b5885663c3ed896eb49e4Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: routesSave260709a2994b5885663c3ed896eb49e4.url(options),
            method: 'post',
        })
    
    routesSave260709a2994b5885663c3ed896eb49e4.form = routesSave260709a2994b5885663c3ed896eb49e4Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/api/admin/routes'
 */
const routesSaved03c058c857c495c7875bf4e33eb9a37 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: routesSaved03c058c857c495c7875bf4e33eb9a37.url(options),
    method: 'post',
})

routesSaved03c058c857c495c7875bf4e33eb9a37.definition = {
    methods: ["post"],
    url: '/api/admin/routes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/api/admin/routes'
 */
routesSaved03c058c857c495c7875bf4e33eb9a37.url = (options?: RouteQueryOptions) => {
    return routesSaved03c058c857c495c7875bf4e33eb9a37.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/api/admin/routes'
 */
routesSaved03c058c857c495c7875bf4e33eb9a37.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: routesSaved03c058c857c495c7875bf4e33eb9a37.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/api/admin/routes'
 */
    const routesSaved03c058c857c495c7875bf4e33eb9a37Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: routesSaved03c058c857c495c7875bf4e33eb9a37.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:124
 * @route '/api/admin/routes'
 */
        routesSaved03c058c857c495c7875bf4e33eb9a37Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: routesSaved03c058c857c495c7875bf4e33eb9a37.url(options),
            method: 'post',
        })
    
    routesSaved03c058c857c495c7875bf4e33eb9a37.form = routesSaved03c058c857c495c7875bf4e33eb9a37Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::routesSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `routesSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const routesSave = {
    '/admin/routes': routesSave260709a2994b5885663c3ed896eb49e4,
    '/api/admin/routes': routesSaved03c058c857c495c7875bf4e33eb9a37,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/admin/routes/{id}'
 */
const routesDelete892696eaa06978f5da649fbfe842d6b4 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: routesDelete892696eaa06978f5da649fbfe842d6b4.url(args, options),
    method: 'delete',
})

routesDelete892696eaa06978f5da649fbfe842d6b4.definition = {
    methods: ["delete"],
    url: '/admin/routes/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/admin/routes/{id}'
 */
routesDelete892696eaa06978f5da649fbfe842d6b4.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return routesDelete892696eaa06978f5da649fbfe842d6b4.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/admin/routes/{id}'
 */
routesDelete892696eaa06978f5da649fbfe842d6b4.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: routesDelete892696eaa06978f5da649fbfe842d6b4.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/admin/routes/{id}'
 */
    const routesDelete892696eaa06978f5da649fbfe842d6b4Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: routesDelete892696eaa06978f5da649fbfe842d6b4.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/admin/routes/{id}'
 */
        routesDelete892696eaa06978f5da649fbfe842d6b4Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: routesDelete892696eaa06978f5da649fbfe842d6b4.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    routesDelete892696eaa06978f5da649fbfe842d6b4.form = routesDelete892696eaa06978f5da649fbfe842d6b4Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/api/admin/routes/{id}'
 */
const routesDelete8305489b17f281e582cc7a36a0241411 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: routesDelete8305489b17f281e582cc7a36a0241411.url(args, options),
    method: 'delete',
})

routesDelete8305489b17f281e582cc7a36a0241411.definition = {
    methods: ["delete"],
    url: '/api/admin/routes/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/api/admin/routes/{id}'
 */
routesDelete8305489b17f281e582cc7a36a0241411.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return routesDelete8305489b17f281e582cc7a36a0241411.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/api/admin/routes/{id}'
 */
routesDelete8305489b17f281e582cc7a36a0241411.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: routesDelete8305489b17f281e582cc7a36a0241411.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/api/admin/routes/{id}'
 */
    const routesDelete8305489b17f281e582cc7a36a0241411Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: routesDelete8305489b17f281e582cc7a36a0241411.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:189
 * @route '/api/admin/routes/{id}'
 */
        routesDelete8305489b17f281e582cc7a36a0241411Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: routesDelete8305489b17f281e582cc7a36a0241411.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    routesDelete8305489b17f281e582cc7a36a0241411.form = routesDelete8305489b17f281e582cc7a36a0241411Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::routesDelete, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `routesDelete['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const routesDelete = {
    '/admin/routes/{id}': routesDelete892696eaa06978f5da649fbfe842d6b4,
    '/api/admin/routes/{id}': routesDelete8305489b17f281e582cc7a36a0241411,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/admin/schedules'
 */
const schedulesSavebfe430ac67b7d9113c504c70a6b3abe8 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.url(options),
    method: 'post',
})

schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.definition = {
    methods: ["post"],
    url: '/admin/schedules',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/admin/schedules'
 */
schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.url = (options?: RouteQueryOptions) => {
    return schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/admin/schedules'
 */
schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/admin/schedules'
 */
    const schedulesSavebfe430ac67b7d9113c504c70a6b3abe8Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/admin/schedules'
 */
        schedulesSavebfe430ac67b7d9113c504c70a6b3abe8Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.url(options),
            method: 'post',
        })
    
    schedulesSavebfe430ac67b7d9113c504c70a6b3abe8.form = schedulesSavebfe430ac67b7d9113c504c70a6b3abe8Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/api/admin/schedules'
 */
const schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.url(options),
    method: 'post',
})

schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.definition = {
    methods: ["post"],
    url: '/api/admin/schedules',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/api/admin/schedules'
 */
schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.url = (options?: RouteQueryOptions) => {
    return schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/api/admin/schedules'
 */
schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/api/admin/schedules'
 */
    const schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:397
 * @route '/api/admin/schedules'
 */
        schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.url(options),
            method: 'post',
        })
    
    schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1.form = schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::schedulesSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `schedulesSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const schedulesSave = {
    '/admin/schedules': schedulesSavebfe430ac67b7d9113c504c70a6b3abe8,
    '/api/admin/schedules': schedulesSave4e9bebb45f3b7bb411ca92ba7065fde1,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/admin/schedules/{id}'
 */
const schedulesDelete8b4847c506946fbf0e70f38699e040e2 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: schedulesDelete8b4847c506946fbf0e70f38699e040e2.url(args, options),
    method: 'delete',
})

schedulesDelete8b4847c506946fbf0e70f38699e040e2.definition = {
    methods: ["delete"],
    url: '/admin/schedules/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/admin/schedules/{id}'
 */
schedulesDelete8b4847c506946fbf0e70f38699e040e2.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return schedulesDelete8b4847c506946fbf0e70f38699e040e2.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/admin/schedules/{id}'
 */
schedulesDelete8b4847c506946fbf0e70f38699e040e2.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: schedulesDelete8b4847c506946fbf0e70f38699e040e2.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/admin/schedules/{id}'
 */
    const schedulesDelete8b4847c506946fbf0e70f38699e040e2Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: schedulesDelete8b4847c506946fbf0e70f38699e040e2.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/admin/schedules/{id}'
 */
        schedulesDelete8b4847c506946fbf0e70f38699e040e2Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: schedulesDelete8b4847c506946fbf0e70f38699e040e2.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    schedulesDelete8b4847c506946fbf0e70f38699e040e2.form = schedulesDelete8b4847c506946fbf0e70f38699e040e2Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/api/admin/schedules/{id}'
 */
const schedulesDelete8439c93c6d55eb2284ac7416d247fa98 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: schedulesDelete8439c93c6d55eb2284ac7416d247fa98.url(args, options),
    method: 'delete',
})

schedulesDelete8439c93c6d55eb2284ac7416d247fa98.definition = {
    methods: ["delete"],
    url: '/api/admin/schedules/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/api/admin/schedules/{id}'
 */
schedulesDelete8439c93c6d55eb2284ac7416d247fa98.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return schedulesDelete8439c93c6d55eb2284ac7416d247fa98.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/api/admin/schedules/{id}'
 */
schedulesDelete8439c93c6d55eb2284ac7416d247fa98.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: schedulesDelete8439c93c6d55eb2284ac7416d247fa98.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/api/admin/schedules/{id}'
 */
    const schedulesDelete8439c93c6d55eb2284ac7416d247fa98Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: schedulesDelete8439c93c6d55eb2284ac7416d247fa98.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:617
 * @route '/api/admin/schedules/{id}'
 */
        schedulesDelete8439c93c6d55eb2284ac7416d247fa98Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: schedulesDelete8439c93c6d55eb2284ac7416d247fa98.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    schedulesDelete8439c93c6d55eb2284ac7416d247fa98.form = schedulesDelete8439c93c6d55eb2284ac7416d247fa98Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::schedulesDelete, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `schedulesDelete['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const schedulesDelete = {
    '/admin/schedules/{id}': schedulesDelete8b4847c506946fbf0e70f38699e040e2,
    '/api/admin/schedules/{id}': schedulesDelete8439c93c6d55eb2284ac7416d247fa98,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/admin/segments'
 */
const segmentsSave659d9d735bff082ab31103cede9d51ef = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsSave659d9d735bff082ab31103cede9d51ef.url(options),
    method: 'post',
})

segmentsSave659d9d735bff082ab31103cede9d51ef.definition = {
    methods: ["post"],
    url: '/admin/segments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/admin/segments'
 */
segmentsSave659d9d735bff082ab31103cede9d51ef.url = (options?: RouteQueryOptions) => {
    return segmentsSave659d9d735bff082ab31103cede9d51ef.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/admin/segments'
 */
segmentsSave659d9d735bff082ab31103cede9d51ef.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsSave659d9d735bff082ab31103cede9d51ef.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/admin/segments'
 */
    const segmentsSave659d9d735bff082ab31103cede9d51efForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: segmentsSave659d9d735bff082ab31103cede9d51ef.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/admin/segments'
 */
        segmentsSave659d9d735bff082ab31103cede9d51efForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: segmentsSave659d9d735bff082ab31103cede9d51ef.url(options),
            method: 'post',
        })
    
    segmentsSave659d9d735bff082ab31103cede9d51ef.form = segmentsSave659d9d735bff082ab31103cede9d51efForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/api/admin/segments'
 */
const segmentsSavef810db6b33a3464d221f1232543867b5 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsSavef810db6b33a3464d221f1232543867b5.url(options),
    method: 'post',
})

segmentsSavef810db6b33a3464d221f1232543867b5.definition = {
    methods: ["post"],
    url: '/api/admin/segments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/api/admin/segments'
 */
segmentsSavef810db6b33a3464d221f1232543867b5.url = (options?: RouteQueryOptions) => {
    return segmentsSavef810db6b33a3464d221f1232543867b5.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/api/admin/segments'
 */
segmentsSavef810db6b33a3464d221f1232543867b5.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsSavef810db6b33a3464d221f1232543867b5.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/api/admin/segments'
 */
    const segmentsSavef810db6b33a3464d221f1232543867b5Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: segmentsSavef810db6b33a3464d221f1232543867b5.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1210
 * @route '/api/admin/segments'
 */
        segmentsSavef810db6b33a3464d221f1232543867b5Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: segmentsSavef810db6b33a3464d221f1232543867b5.url(options),
            method: 'post',
        })
    
    segmentsSavef810db6b33a3464d221f1232543867b5.form = segmentsSavef810db6b33a3464d221f1232543867b5Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::segmentsSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `segmentsSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const segmentsSave = {
    '/admin/segments': segmentsSave659d9d735bff082ab31103cede9d51ef,
    '/api/admin/segments': segmentsSavef810db6b33a3464d221f1232543867b5,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/admin/segments/{id}'
 */
const segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.url(args, options),
    method: 'delete',
})

segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.definition = {
    methods: ["delete"],
    url: '/admin/segments/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/admin/segments/{id}'
 */
segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/admin/segments/{id}'
 */
segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/admin/segments/{id}'
 */
    const segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26cForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/admin/segments/{id}'
 */
        segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26cForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c.form = segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26cForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/api/admin/segments/{id}'
 */
const segmentsDeletebccb487d9af87184faa846cb38e36143 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: segmentsDeletebccb487d9af87184faa846cb38e36143.url(args, options),
    method: 'delete',
})

segmentsDeletebccb487d9af87184faa846cb38e36143.definition = {
    methods: ["delete"],
    url: '/api/admin/segments/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/api/admin/segments/{id}'
 */
segmentsDeletebccb487d9af87184faa846cb38e36143.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return segmentsDeletebccb487d9af87184faa846cb38e36143.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/api/admin/segments/{id}'
 */
segmentsDeletebccb487d9af87184faa846cb38e36143.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: segmentsDeletebccb487d9af87184faa846cb38e36143.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/api/admin/segments/{id}'
 */
    const segmentsDeletebccb487d9af87184faa846cb38e36143Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: segmentsDeletebccb487d9af87184faa846cb38e36143.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1293
 * @route '/api/admin/segments/{id}'
 */
        segmentsDeletebccb487d9af87184faa846cb38e36143Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: segmentsDeletebccb487d9af87184faa846cb38e36143.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    segmentsDeletebccb487d9af87184faa846cb38e36143.form = segmentsDeletebccb487d9af87184faa846cb38e36143Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::segmentsDelete, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `segmentsDelete['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const segmentsDelete = {
    '/admin/segments/{id}': segmentsDelete27e57f250e1b4fb4d6f09f34b95bf26c,
    '/api/admin/segments/{id}': segmentsDeletebccb487d9af87184faa846cb38e36143,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/admin/units'
 */
const unitsSave90949abaf965b6dea7349dc727227047 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: unitsSave90949abaf965b6dea7349dc727227047.url(options),
    method: 'post',
})

unitsSave90949abaf965b6dea7349dc727227047.definition = {
    methods: ["post"],
    url: '/admin/units',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/admin/units'
 */
unitsSave90949abaf965b6dea7349dc727227047.url = (options?: RouteQueryOptions) => {
    return unitsSave90949abaf965b6dea7349dc727227047.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/admin/units'
 */
unitsSave90949abaf965b6dea7349dc727227047.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: unitsSave90949abaf965b6dea7349dc727227047.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/admin/units'
 */
    const unitsSave90949abaf965b6dea7349dc727227047Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: unitsSave90949abaf965b6dea7349dc727227047.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/admin/units'
 */
        unitsSave90949abaf965b6dea7349dc727227047Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: unitsSave90949abaf965b6dea7349dc727227047.url(options),
            method: 'post',
        })
    
    unitsSave90949abaf965b6dea7349dc727227047.form = unitsSave90949abaf965b6dea7349dc727227047Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/api/admin/units'
 */
const unitsSaveb98c912fbde4835c8086368ba00a7286 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: unitsSaveb98c912fbde4835c8086368ba00a7286.url(options),
    method: 'post',
})

unitsSaveb98c912fbde4835c8086368ba00a7286.definition = {
    methods: ["post"],
    url: '/api/admin/units',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/api/admin/units'
 */
unitsSaveb98c912fbde4835c8086368ba00a7286.url = (options?: RouteQueryOptions) => {
    return unitsSaveb98c912fbde4835c8086368ba00a7286.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/api/admin/units'
 */
unitsSaveb98c912fbde4835c8086368ba00a7286.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: unitsSaveb98c912fbde4835c8086368ba00a7286.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/api/admin/units'
 */
    const unitsSaveb98c912fbde4835c8086368ba00a7286Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: unitsSaveb98c912fbde4835c8086368ba00a7286.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5290
 * @route '/api/admin/units'
 */
        unitsSaveb98c912fbde4835c8086368ba00a7286Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: unitsSaveb98c912fbde4835c8086368ba00a7286.url(options),
            method: 'post',
        })
    
    unitsSaveb98c912fbde4835c8086368ba00a7286.form = unitsSaveb98c912fbde4835c8086368ba00a7286Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::unitsSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `unitsSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const unitsSave = {
    '/admin/units': unitsSave90949abaf965b6dea7349dc727227047,
    '/api/admin/units': unitsSaveb98c912fbde4835c8086368ba00a7286,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/admin/units/{id}'
 */
const unitsDeleteca3291885e39d967848e6033f0b24045 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: unitsDeleteca3291885e39d967848e6033f0b24045.url(args, options),
    method: 'delete',
})

unitsDeleteca3291885e39d967848e6033f0b24045.definition = {
    methods: ["delete"],
    url: '/admin/units/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/admin/units/{id}'
 */
unitsDeleteca3291885e39d967848e6033f0b24045.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return unitsDeleteca3291885e39d967848e6033f0b24045.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/admin/units/{id}'
 */
unitsDeleteca3291885e39d967848e6033f0b24045.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: unitsDeleteca3291885e39d967848e6033f0b24045.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/admin/units/{id}'
 */
    const unitsDeleteca3291885e39d967848e6033f0b24045Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: unitsDeleteca3291885e39d967848e6033f0b24045.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/admin/units/{id}'
 */
        unitsDeleteca3291885e39d967848e6033f0b24045Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: unitsDeleteca3291885e39d967848e6033f0b24045.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    unitsDeleteca3291885e39d967848e6033f0b24045.form = unitsDeleteca3291885e39d967848e6033f0b24045Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/api/admin/units/{id}'
 */
const unitsDelete27843019b07c190b1b9dc6ad55e72536 = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: unitsDelete27843019b07c190b1b9dc6ad55e72536.url(args, options),
    method: 'delete',
})

unitsDelete27843019b07c190b1b9dc6ad55e72536.definition = {
    methods: ["delete"],
    url: '/api/admin/units/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/api/admin/units/{id}'
 */
unitsDelete27843019b07c190b1b9dc6ad55e72536.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return unitsDelete27843019b07c190b1b9dc6ad55e72536.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/api/admin/units/{id}'
 */
unitsDelete27843019b07c190b1b9dc6ad55e72536.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: unitsDelete27843019b07c190b1b9dc6ad55e72536.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/api/admin/units/{id}'
 */
    const unitsDelete27843019b07c190b1b9dc6ad55e72536Form = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: unitsDelete27843019b07c190b1b9dc6ad55e72536.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5441
 * @route '/api/admin/units/{id}'
 */
        unitsDelete27843019b07c190b1b9dc6ad55e72536Form.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: unitsDelete27843019b07c190b1b9dc6ad55e72536.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    unitsDelete27843019b07c190b1b9dc6ad55e72536.form = unitsDelete27843019b07c190b1b9dc6ad55e72536Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::unitsDelete, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `unitsDelete['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const unitsDelete = {
    '/admin/units/{id}': unitsDeleteca3291885e39d967848e6033f0b24045,
    '/api/admin/units/{id}': unitsDelete27843019b07c190b1b9dc6ad55e72536,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
const armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url(options),
    method: 'get',
})

armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.definition = {
    methods: ["get","head"],
    url: '/admin/armada-categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url = (options?: RouteQueryOptions) => {
    return armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
    const armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452fForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
        armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452fForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/admin/armada-categories'
 */
        armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452fForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f.form = armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452fForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
const armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url(options),
    method: 'get',
})

armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.definition = {
    methods: ["get","head"],
    url: '/api/admin/armada-categories',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url = (options?: RouteQueryOptions) => {
    return armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
    const armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3dForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
        armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3dForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5460
 * @route '/api/admin/armada-categories'
 */
        armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3dForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d.form = armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3dForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::armadaCategoriesIndex, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `armadaCategoriesIndex['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const armadaCategoriesIndex = {
    '/admin/armada-categories': armadaCategoriesIndex1c3cf364ee3a36e78da257cc9dcf452f,
    '/api/admin/armada-categories': armadaCategoriesIndex6a77c3d7ae9112c4e7b646f3918a4e3d,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
const reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url(options),
    method: 'get',
})

reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.definition = {
    methods: ["get","head"],
    url: '/admin/reports/summary',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url = (options?: RouteQueryOptions) => {
    return reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
    const reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
        reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/admin/reports/summary'
 */
        reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5.form = reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
const reportsSummary528e8c9b8a71a0671676113f7cd06390 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsSummary528e8c9b8a71a0671676113f7cd06390.url(options),
    method: 'get',
})

reportsSummary528e8c9b8a71a0671676113f7cd06390.definition = {
    methods: ["get","head"],
    url: '/api/admin/reports/summary',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
reportsSummary528e8c9b8a71a0671676113f7cd06390.url = (options?: RouteQueryOptions) => {
    return reportsSummary528e8c9b8a71a0671676113f7cd06390.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
reportsSummary528e8c9b8a71a0671676113f7cd06390.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsSummary528e8c9b8a71a0671676113f7cd06390.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
reportsSummary528e8c9b8a71a0671676113f7cd06390.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsSummary528e8c9b8a71a0671676113f7cd06390.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
    const reportsSummary528e8c9b8a71a0671676113f7cd06390Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsSummary528e8c9b8a71a0671676113f7cd06390.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
        reportsSummary528e8c9b8a71a0671676113f7cd06390Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsSummary528e8c9b8a71a0671676113f7cd06390.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1754
 * @route '/api/admin/reports/summary'
 */
        reportsSummary528e8c9b8a71a0671676113f7cd06390Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsSummary528e8c9b8a71a0671676113f7cd06390.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsSummary528e8c9b8a71a0671676113f7cd06390.form = reportsSummary528e8c9b8a71a0671676113f7cd06390Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::reportsSummary, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `reportsSummary['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const reportsSummary = {
    '/admin/reports/summary': reportsSummaryc473fc0bfde87e12ac9b1b955a3807b5,
    '/api/admin/reports/summary': reportsSummary528e8c9b8a71a0671676113f7cd06390,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
const reportsBookingsCsva201bfb108c0178addcb7248dace708c = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url(options),
    method: 'get',
})

reportsBookingsCsva201bfb108c0178addcb7248dace708c.definition = {
    methods: ["get","head"],
    url: '/admin/reports/bookings-csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
reportsBookingsCsva201bfb108c0178addcb7248dace708c.url = (options?: RouteQueryOptions) => {
    return reportsBookingsCsva201bfb108c0178addcb7248dace708c.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
reportsBookingsCsva201bfb108c0178addcb7248dace708c.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
reportsBookingsCsva201bfb108c0178addcb7248dace708c.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
    const reportsBookingsCsva201bfb108c0178addcb7248dace708cForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
        reportsBookingsCsva201bfb108c0178addcb7248dace708cForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/admin/reports/bookings-csv'
 */
        reportsBookingsCsva201bfb108c0178addcb7248dace708cForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsBookingsCsva201bfb108c0178addcb7248dace708c.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsBookingsCsva201bfb108c0178addcb7248dace708c.form = reportsBookingsCsva201bfb108c0178addcb7248dace708cForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
const reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url(options),
    method: 'get',
})

reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.definition = {
    methods: ["get","head"],
    url: '/api/admin/reports/bookings-csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url = (options?: RouteQueryOptions) => {
    return reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
    const reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
        reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2296
 * @route '/api/admin/reports/bookings-csv'
 */
        reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560.form = reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::reportsBookingsCsv, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `reportsBookingsCsv['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const reportsBookingsCsv = {
    '/admin/reports/bookings-csv': reportsBookingsCsva201bfb108c0178addcb7248dace708c,
    '/api/admin/reports/bookings-csv': reportsBookingsCsvf06fa765b3d7784e8a116b399b9a9560,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
const reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url(options),
    method: 'get',
})

reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.definition = {
    methods: ["get","head"],
    url: '/admin/reports/revenue-csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url = (options?: RouteQueryOptions) => {
    return reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
    const reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bcForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
        reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bcForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/admin/reports/revenue-csv'
 */
        reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bcForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc.form = reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bcForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
const reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url(options),
    method: 'get',
})

reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.definition = {
    methods: ["get","head"],
    url: '/api/admin/reports/revenue-csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url = (options?: RouteQueryOptions) => {
    return reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
    const reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7dForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
        reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7dForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2369
 * @route '/api/admin/reports/revenue-csv'
 */
        reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7dForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d.form = reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7dForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::reportsRevenueCsv, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `reportsRevenueCsv['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const reportsRevenueCsv = {
    '/admin/reports/revenue-csv': reportsRevenueCsv81ac2bcf72d81e2325b4eb8be87f95bc,
    '/api/admin/reports/revenue-csv': reportsRevenueCsv7b3662c869ddfd492e6befbd87fa6c7d,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
const activityLogsIndex01ac6e5e2fd9905d667378912510af5b = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url(options),
    method: 'get',
})

activityLogsIndex01ac6e5e2fd9905d667378912510af5b.definition = {
    methods: ["get","head"],
    url: '/admin/activity-logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url = (options?: RouteQueryOptions) => {
    return activityLogsIndex01ac6e5e2fd9905d667378912510af5b.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
activityLogsIndex01ac6e5e2fd9905d667378912510af5b.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
activityLogsIndex01ac6e5e2fd9905d667378912510af5b.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
    const activityLogsIndex01ac6e5e2fd9905d667378912510af5bForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
        activityLogsIndex01ac6e5e2fd9905d667378912510af5bForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/admin/activity-logs'
 */
        activityLogsIndex01ac6e5e2fd9905d667378912510af5bForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogsIndex01ac6e5e2fd9905d667378912510af5b.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    activityLogsIndex01ac6e5e2fd9905d667378912510af5b.form = activityLogsIndex01ac6e5e2fd9905d667378912510af5bForm
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
const activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469 = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url(options),
    method: 'get',
})

activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.definition = {
    methods: ["get","head"],
    url: '/api/admin/activity-logs',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url = (options?: RouteQueryOptions) => {
    return activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
    const activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469Form = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
        activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469Form.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1720
 * @route '/api/admin/activity-logs'
 */
        activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469Form.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469.form = activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::activityLogsIndex, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `activityLogsIndex['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const activityLogsIndex = {
    '/admin/activity-logs': activityLogsIndex01ac6e5e2fd9905d667378912510af5b,
    '/api/admin/activity-logs': activityLogsIndex8ce48cb3ba57ed0229ae96562bba6469,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
export const routesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: routesIndex.url(options),
    method: 'get',
})

routesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/routes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
routesIndex.url = (options?: RouteQueryOptions) => {
    return routesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
routesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: routesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
routesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: routesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
    const routesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: routesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
        routesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: routesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::routesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:96
 * @route '/api/admin/routes'
 */
        routesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: routesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    routesIndex.form = routesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
export const schedulesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: schedulesIndex.url(options),
    method: 'get',
})

schedulesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/schedules',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
schedulesIndex.url = (options?: RouteQueryOptions) => {
    return schedulesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
schedulesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: schedulesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
schedulesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: schedulesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
    const schedulesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: schedulesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
        schedulesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: schedulesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::schedulesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:210
 * @route '/api/admin/schedules'
 */
        schedulesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: schedulesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    schedulesIndex.form = schedulesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
export const driversIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversIndex.url(options),
    method: 'get',
})

driversIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/drivers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
driversIndex.url = (options?: RouteQueryOptions) => {
    return driversIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
driversIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
driversIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: driversIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
    const driversIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: driversIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
        driversIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:641
 * @route '/api/admin/drivers'
 */
        driversIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    driversIndex.form = driversIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:777
 * @route '/api/admin/drivers'
 */
export const driversSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: driversSave.url(options),
    method: 'post',
})

driversSave.definition = {
    methods: ["post"],
    url: '/api/admin/drivers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:777
 * @route '/api/admin/drivers'
 */
driversSave.url = (options?: RouteQueryOptions) => {
    return driversSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:777
 * @route '/api/admin/drivers'
 */
driversSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: driversSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:777
 * @route '/api/admin/drivers'
 */
    const driversSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: driversSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:777
 * @route '/api/admin/drivers'
 */
        driversSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: driversSave.url(options),
            method: 'post',
        })
    
    driversSave.form = driversSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:887
 * @route '/api/admin/drivers/{id}'
 */
export const driversDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: driversDelete.url(args, options),
    method: 'delete',
})

driversDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/drivers/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:887
 * @route '/api/admin/drivers/{id}'
 */
driversDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return driversDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:887
 * @route '/api/admin/drivers/{id}'
 */
driversDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: driversDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:887
 * @route '/api/admin/drivers/{id}'
 */
    const driversDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: driversDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:887
 * @route '/api/admin/drivers/{id}'
 */
        driversDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: driversDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    driversDelete.form = driversDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
export const luggageServicesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageServicesIndex.url(options),
    method: 'get',
})

luggageServicesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/luggage-services',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
luggageServicesIndex.url = (options?: RouteQueryOptions) => {
    return luggageServicesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
luggageServicesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageServicesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
luggageServicesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: luggageServicesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
    const luggageServicesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: luggageServicesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
        luggageServicesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageServicesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageServicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:902
 * @route '/api/admin/luggage-services'
 */
        luggageServicesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageServicesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    luggageServicesIndex.form = luggageServicesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
export const luggageRatesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageRatesIndex.url(options),
    method: 'get',
})

luggageRatesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/luggage-rates',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
luggageRatesIndex.url = (options?: RouteQueryOptions) => {
    return luggageRatesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
luggageRatesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageRatesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
luggageRatesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: luggageRatesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
    const luggageRatesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: luggageRatesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
        luggageRatesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageRatesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1013
 * @route '/api/admin/luggage-rates'
 */
        luggageRatesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageRatesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    luggageRatesIndex.form = luggageRatesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1043
 * @route '/api/admin/luggage-rates/{segmentId}'
 */
export const luggageRatesSave = (args: { segmentId: string | number } | [segmentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: luggageRatesSave.url(args, options),
    method: 'put',
})

luggageRatesSave.definition = {
    methods: ["put"],
    url: '/api/admin/luggage-rates/{segmentId}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1043
 * @route '/api/admin/luggage-rates/{segmentId}'
 */
luggageRatesSave.url = (args: { segmentId: string | number } | [segmentId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { segmentId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    segmentId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        segmentId: args.segmentId,
                }

    return luggageRatesSave.definition.url
            .replace('{segmentId}', parsedArgs.segmentId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1043
 * @route '/api/admin/luggage-rates/{segmentId}'
 */
luggageRatesSave.put = (args: { segmentId: string | number } | [segmentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: luggageRatesSave.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1043
 * @route '/api/admin/luggage-rates/{segmentId}'
 */
    const luggageRatesSaveForm = (args: { segmentId: string | number } | [segmentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageRatesSave.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageRatesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1043
 * @route '/api/admin/luggage-rates/{segmentId}'
 */
        luggageRatesSaveForm.put = (args: { segmentId: string | number } | [segmentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageRatesSave.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    luggageRatesSave.form = luggageRatesSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
export const segmentsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: segmentsIndex.url(options),
    method: 'get',
})

segmentsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/segments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
segmentsIndex.url = (options?: RouteQueryOptions) => {
    return segmentsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
segmentsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: segmentsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
segmentsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: segmentsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
    const segmentsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: segmentsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
        segmentsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: segmentsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1079
 * @route '/api/admin/segments'
 */
        segmentsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: segmentsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    segmentsIndex.form = segmentsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsPublicBookingVisibility
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1162
 * @route '/api/admin/segments/{id}/public-visibility'
 */
export const segmentsPublicBookingVisibility = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsPublicBookingVisibility.url(args, options),
    method: 'post',
})

segmentsPublicBookingVisibility.definition = {
    methods: ["post"],
    url: '/api/admin/segments/{id}/public-visibility',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsPublicBookingVisibility
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1162
 * @route '/api/admin/segments/{id}/public-visibility'
 */
segmentsPublicBookingVisibility.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return segmentsPublicBookingVisibility.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsPublicBookingVisibility
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1162
 * @route '/api/admin/segments/{id}/public-visibility'
 */
segmentsPublicBookingVisibility.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: segmentsPublicBookingVisibility.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsPublicBookingVisibility
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1162
 * @route '/api/admin/segments/{id}/public-visibility'
 */
    const segmentsPublicBookingVisibilityForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: segmentsPublicBookingVisibility.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::segmentsPublicBookingVisibility
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1162
 * @route '/api/admin/segments/{id}/public-visibility'
 */
        segmentsPublicBookingVisibilityForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: segmentsPublicBookingVisibility.url(args, options),
            method: 'post',
        })
    
    segmentsPublicBookingVisibility.form = segmentsPublicBookingVisibilityForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
export const customersTemplate = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customersTemplate.url(options),
    method: 'get',
})

customersTemplate.definition = {
    methods: ["get","head"],
    url: '/api/admin/customers/template',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
customersTemplate.url = (options?: RouteQueryOptions) => {
    return customersTemplate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
customersTemplate.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customersTemplate.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
customersTemplate.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: customersTemplate.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
    const customersTemplateForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: customersTemplate.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
        customersTemplateForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customersTemplate.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersTemplate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1596
 * @route '/api/admin/customers/template'
 */
        customersTemplateForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customersTemplate.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    customersTemplate.form = customersTemplateForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersImport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1607
 * @route '/api/admin/customers/import'
 */
export const customersImport = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customersImport.url(options),
    method: 'post',
})

customersImport.definition = {
    methods: ["post"],
    url: '/api/admin/customers/import',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersImport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1607
 * @route '/api/admin/customers/import'
 */
customersImport.url = (options?: RouteQueryOptions) => {
    return customersImport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersImport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1607
 * @route '/api/admin/customers/import'
 */
customersImport.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customersImport.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersImport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1607
 * @route '/api/admin/customers/import'
 */
    const customersImportForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customersImport.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersImport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1607
 * @route '/api/admin/customers/import'
 */
        customersImportForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customersImport.url(options),
            method: 'post',
        })
    
    customersImport.form = customersImportForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
export const customersIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customersIndex.url(options),
    method: 'get',
})

customersIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/customers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
customersIndex.url = (options?: RouteQueryOptions) => {
    return customersIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
customersIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customersIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
customersIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: customersIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
    const customersIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: customersIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
        customersIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customersIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1306
 * @route '/api/admin/customers'
 */
        customersIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customersIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    customersIndex.form = customersIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
export const customerHistory = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerHistory.url(args, options),
    method: 'get',
})

customerHistory.definition = {
    methods: ["get","head"],
    url: '/api/admin/customers/{id}/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
customerHistory.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return customerHistory.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
customerHistory.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerHistory.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
customerHistory.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: customerHistory.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
    const customerHistoryForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: customerHistory.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
        customerHistoryForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerHistory.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerHistory
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1365
 * @route '/api/admin/customers/{id}/history'
 */
        customerHistoryForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerHistory.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    customerHistory.form = customerHistoryForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1505
 * @route '/api/admin/customers'
 */
export const customersSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customersSave.url(options),
    method: 'post',
})

customersSave.definition = {
    methods: ["post"],
    url: '/api/admin/customers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1505
 * @route '/api/admin/customers'
 */
customersSave.url = (options?: RouteQueryOptions) => {
    return customersSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1505
 * @route '/api/admin/customers'
 */
customersSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customersSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1505
 * @route '/api/admin/customers'
 */
    const customersSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customersSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1505
 * @route '/api/admin/customers'
 */
        customersSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customersSave.url(options),
            method: 'post',
        })
    
    customersSave.form = customersSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1582
 * @route '/api/admin/customers/{id}'
 */
export const customersDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customersDelete.url(args, options),
    method: 'delete',
})

customersDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/customers/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1582
 * @route '/api/admin/customers/{id}'
 */
customersDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return customersDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1582
 * @route '/api/admin/customers/{id}'
 */
customersDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customersDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1582
 * @route '/api/admin/customers/{id}'
 */
    const customersDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customersDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:1582
 * @route '/api/admin/customers/{id}'
 */
        customersDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customersDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    customersDelete.form = customersDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
export const armadasExport = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasExport.url(options),
    method: 'get',
})

armadasExport.definition = {
    methods: ["get","head"],
    url: '/api/admin/armadas/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
armadasExport.url = (options?: RouteQueryOptions) => {
    return armadasExport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
armadasExport.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasExport.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
armadasExport.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: armadasExport.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
    const armadasExportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: armadasExport.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
        armadasExportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasExport.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5563
 * @route '/api/admin/armadas/export'
 */
        armadasExportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasExport.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    armadasExport.form = armadasExportForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
export const driversExport = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversExport.url(options),
    method: 'get',
})

driversExport.definition = {
    methods: ["get","head"],
    url: '/api/admin/drivers/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
driversExport.url = (options?: RouteQueryOptions) => {
    return driversExport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
driversExport.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversExport.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
driversExport.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: driversExport.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
    const driversExportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: driversExport.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
        driversExportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversExport.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:714
 * @route '/api/admin/drivers/export'
 */
        driversExportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversExport.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    driversExport.form = driversExportForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
export const driversShow = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversShow.url(args, options),
    method: 'get',
})

driversShow.definition = {
    methods: ["get","head"],
    url: '/api/admin/drivers/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
driversShow.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return driversShow.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
driversShow.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: driversShow.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
driversShow.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: driversShow.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
    const driversShowForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: driversShow.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
        driversShowForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversShow.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::driversShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:694
 * @route '/api/admin/drivers/{id}'
 */
        driversShowForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: driversShow.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    driversShow.form = driversShowForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
export const chartersIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chartersIndex.url(options),
    method: 'get',
})

chartersIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/charters',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
chartersIndex.url = (options?: RouteQueryOptions) => {
    return chartersIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
chartersIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chartersIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
chartersIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chartersIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
    const chartersIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chartersIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
        chartersIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chartersIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2517
 * @route '/api/admin/charters'
 */
        chartersIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chartersIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    chartersIndex.form = chartersIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
export const chartersShow = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chartersShow.url(args, options),
    method: 'get',
})

chartersShow.definition = {
    methods: ["get","head"],
    url: '/api/admin/charters/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
chartersShow.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return chartersShow.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
chartersShow.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: chartersShow.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
chartersShow.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: chartersShow.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
    const chartersShowForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: chartersShow.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
        chartersShowForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chartersShow.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2795
 * @route '/api/admin/charters/{id}'
 */
        chartersShowForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: chartersShow.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    chartersShow.form = chartersShowForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2866
 * @route '/api/admin/charters'
 */
export const chartersSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersSave.url(options),
    method: 'post',
})

chartersSave.definition = {
    methods: ["post"],
    url: '/api/admin/charters',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2866
 * @route '/api/admin/charters'
 */
chartersSave.url = (options?: RouteQueryOptions) => {
    return chartersSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2866
 * @route '/api/admin/charters'
 */
chartersSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2866
 * @route '/api/admin/charters'
 */
    const chartersSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:2866
 * @route '/api/admin/charters'
 */
        chartersSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersSave.url(options),
            method: 'post',
        })
    
    chartersSave.form = chartersSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3154
 * @route '/api/admin/charters/bulk-delete'
 */
export const chartersBulkDelete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersBulkDelete.url(options),
    method: 'post',
})

chartersBulkDelete.definition = {
    methods: ["post"],
    url: '/api/admin/charters/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3154
 * @route '/api/admin/charters/bulk-delete'
 */
chartersBulkDelete.url = (options?: RouteQueryOptions) => {
    return chartersBulkDelete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3154
 * @route '/api/admin/charters/bulk-delete'
 */
chartersBulkDelete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersBulkDelete.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3154
 * @route '/api/admin/charters/bulk-delete'
 */
    const chartersBulkDeleteForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersBulkDelete.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3154
 * @route '/api/admin/charters/bulk-delete'
 */
        chartersBulkDeleteForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersBulkDelete.url(options),
            method: 'post',
        })
    
    chartersBulkDelete.form = chartersBulkDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkBopDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3181
 * @route '/api/admin/charters/{id}/mark-bop-done'
 */
export const chartersMarkBopDone = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkBopDone.url(args, options),
    method: 'post',
})

chartersMarkBopDone.definition = {
    methods: ["post"],
    url: '/api/admin/charters/{id}/mark-bop-done',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkBopDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3181
 * @route '/api/admin/charters/{id}/mark-bop-done'
 */
chartersMarkBopDone.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return chartersMarkBopDone.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkBopDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3181
 * @route '/api/admin/charters/{id}/mark-bop-done'
 */
chartersMarkBopDone.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkBopDone.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkBopDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3181
 * @route '/api/admin/charters/{id}/mark-bop-done'
 */
    const chartersMarkBopDoneForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersMarkBopDone.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkBopDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3181
 * @route '/api/admin/charters/{id}/mark-bop-done'
 */
        chartersMarkBopDoneForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersMarkBopDone.url(args, options),
            method: 'post',
        })
    
    chartersMarkBopDone.form = chartersMarkBopDoneForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3209
 * @route '/api/admin/charters/{id}/mark-paid'
 */
export const chartersMarkPaid = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkPaid.url(args, options),
    method: 'post',
})

chartersMarkPaid.definition = {
    methods: ["post"],
    url: '/api/admin/charters/{id}/mark-paid',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3209
 * @route '/api/admin/charters/{id}/mark-paid'
 */
chartersMarkPaid.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return chartersMarkPaid.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3209
 * @route '/api/admin/charters/{id}/mark-paid'
 */
chartersMarkPaid.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkPaid.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3209
 * @route '/api/admin/charters/{id}/mark-paid'
 */
    const chartersMarkPaidForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersMarkPaid.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3209
 * @route '/api/admin/charters/{id}/mark-paid'
 */
        chartersMarkPaidForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersMarkPaid.url(args, options),
            method: 'post',
        })
    
    chartersMarkPaid.form = chartersMarkPaidForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3237
 * @route '/api/admin/charters/{id}/mark-done'
 */
export const chartersMarkDone = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkDone.url(args, options),
    method: 'post',
})

chartersMarkDone.definition = {
    methods: ["post"],
    url: '/api/admin/charters/{id}/mark-done',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3237
 * @route '/api/admin/charters/{id}/mark-done'
 */
chartersMarkDone.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return chartersMarkDone.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3237
 * @route '/api/admin/charters/{id}/mark-done'
 */
chartersMarkDone.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: chartersMarkDone.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3237
 * @route '/api/admin/charters/{id}/mark-done'
 */
    const chartersMarkDoneForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersMarkDone.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3237
 * @route '/api/admin/charters/{id}/mark-done'
 */
        chartersMarkDoneForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersMarkDone.url(args, options),
            method: 'post',
        })
    
    chartersMarkDone.form = chartersMarkDoneForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3098
 * @route '/api/admin/charters/{id}'
 */
export const chartersDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: chartersDelete.url(args, options),
    method: 'delete',
})

chartersDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/charters/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3098
 * @route '/api/admin/charters/{id}'
 */
chartersDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return chartersDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3098
 * @route '/api/admin/charters/{id}'
 */
chartersDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: chartersDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3098
 * @route '/api/admin/charters/{id}'
 */
    const chartersDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: chartersDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::chartersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3098
 * @route '/api/admin/charters/{id}'
 */
        chartersDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: chartersDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    chartersDelete.form = chartersDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
export const luggagesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggagesIndex.url(options),
    method: 'get',
})

luggagesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/luggages',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
luggagesIndex.url = (options?: RouteQueryOptions) => {
    return luggagesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
luggagesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggagesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
luggagesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: luggagesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
    const luggagesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: luggagesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
        luggagesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggagesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3285
 * @route '/api/admin/luggages'
 */
        luggagesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggagesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    luggagesIndex.form = luggagesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages'
 */
const luggagesSave221d72786cac56670a26934bad8d7db1 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesSave221d72786cac56670a26934bad8d7db1.url(options),
    method: 'post',
})

luggagesSave221d72786cac56670a26934bad8d7db1.definition = {
    methods: ["post"],
    url: '/api/admin/luggages',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages'
 */
luggagesSave221d72786cac56670a26934bad8d7db1.url = (options?: RouteQueryOptions) => {
    return luggagesSave221d72786cac56670a26934bad8d7db1.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages'
 */
luggagesSave221d72786cac56670a26934bad8d7db1.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesSave221d72786cac56670a26934bad8d7db1.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages'
 */
    const luggagesSave221d72786cac56670a26934bad8d7db1Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesSave221d72786cac56670a26934bad8d7db1.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages'
 */
        luggagesSave221d72786cac56670a26934bad8d7db1Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesSave221d72786cac56670a26934bad8d7db1.url(options),
            method: 'post',
        })
    
    luggagesSave221d72786cac56670a26934bad8d7db1.form = luggagesSave221d72786cac56670a26934bad8d7db1Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages/raw'
 */
const luggagesSavee3e8cf06945b592401b1043df066e98c = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesSavee3e8cf06945b592401b1043df066e98c.url(options),
    method: 'post',
})

luggagesSavee3e8cf06945b592401b1043df066e98c.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/raw',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages/raw'
 */
luggagesSavee3e8cf06945b592401b1043df066e98c.url = (options?: RouteQueryOptions) => {
    return luggagesSavee3e8cf06945b592401b1043df066e98c.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages/raw'
 */
luggagesSavee3e8cf06945b592401b1043df066e98c.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesSavee3e8cf06945b592401b1043df066e98c.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages/raw'
 */
    const luggagesSavee3e8cf06945b592401b1043df066e98cForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesSavee3e8cf06945b592401b1043df066e98c.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3619
 * @route '/api/admin/luggages/raw'
 */
        luggagesSavee3e8cf06945b592401b1043df066e98cForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesSavee3e8cf06945b592401b1043df066e98c.url(options),
            method: 'post',
        })
    
    luggagesSavee3e8cf06945b592401b1043df066e98c.form = luggagesSavee3e8cf06945b592401b1043df066e98cForm

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::luggagesSave, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `luggagesSave['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const luggagesSave = {
    '/api/admin/luggages': luggagesSave221d72786cac56670a26934bad8d7db1,
    '/api/admin/luggages/raw': luggagesSavee3e8cf06945b592401b1043df066e98c,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3855
 * @route '/api/admin/luggages/bulk-delete'
 */
export const luggagesBulkDelete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesBulkDelete.url(options),
    method: 'post',
})

luggagesBulkDelete.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3855
 * @route '/api/admin/luggages/bulk-delete'
 */
luggagesBulkDelete.url = (options?: RouteQueryOptions) => {
    return luggagesBulkDelete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3855
 * @route '/api/admin/luggages/bulk-delete'
 */
luggagesBulkDelete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesBulkDelete.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3855
 * @route '/api/admin/luggages/bulk-delete'
 */
    const luggagesBulkDeleteForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesBulkDelete.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3855
 * @route '/api/admin/luggages/bulk-delete'
 */
        luggagesBulkDeleteForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesBulkDelete.url(options),
            method: 'post',
        })
    
    luggagesBulkDelete.form = luggagesBulkDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3872
 * @route '/api/admin/luggages/bulk-status'
 */
export const luggagesBulkStatus = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesBulkStatus.url(options),
    method: 'post',
})

luggagesBulkStatus.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/bulk-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3872
 * @route '/api/admin/luggages/bulk-status'
 */
luggagesBulkStatus.url = (options?: RouteQueryOptions) => {
    return luggagesBulkStatus.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3872
 * @route '/api/admin/luggages/bulk-status'
 */
luggagesBulkStatus.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesBulkStatus.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3872
 * @route '/api/admin/luggages/bulk-status'
 */
    const luggagesBulkStatusForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesBulkStatus.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesBulkStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3872
 * @route '/api/admin/luggages/bulk-status'
 */
        luggagesBulkStatusForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesBulkStatus.url(options),
            method: 'post',
        })
    
    luggagesBulkStatus.form = luggagesBulkStatusForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3919
 * @route '/api/admin/luggages/{id}/mark-paid'
 */
export const luggagesMarkPaid = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkPaid.url(args, options),
    method: 'post',
})

luggagesMarkPaid.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/mark-paid',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3919
 * @route '/api/admin/luggages/{id}/mark-paid'
 */
luggagesMarkPaid.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesMarkPaid.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3919
 * @route '/api/admin/luggages/{id}/mark-paid'
 */
luggagesMarkPaid.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkPaid.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3919
 * @route '/api/admin/luggages/{id}/mark-paid'
 */
    const luggagesMarkPaidForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesMarkPaid.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3919
 * @route '/api/admin/luggages/{id}/mark-paid'
 */
        luggagesMarkPaidForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesMarkPaid.url(args, options),
            method: 'post',
        })
    
    luggagesMarkPaid.form = luggagesMarkPaidForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkActive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3946
 * @route '/api/admin/luggages/{id}/mark-active'
 */
export const luggagesMarkActive = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkActive.url(args, options),
    method: 'post',
})

luggagesMarkActive.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/mark-active',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkActive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3946
 * @route '/api/admin/luggages/{id}/mark-active'
 */
luggagesMarkActive.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesMarkActive.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkActive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3946
 * @route '/api/admin/luggages/{id}/mark-active'
 */
luggagesMarkActive.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkActive.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkActive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3946
 * @route '/api/admin/luggages/{id}/mark-active'
 */
    const luggagesMarkActiveForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesMarkActive.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkActive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3946
 * @route '/api/admin/luggages/{id}/mark-active'
 */
        luggagesMarkActiveForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesMarkActive.url(args, options),
            method: 'post',
        })
    
    luggagesMarkActive.form = luggagesMarkActiveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3974
 * @route '/api/admin/luggages/{id}/mark-done'
 */
export const luggagesMarkDone = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkDone.url(args, options),
    method: 'post',
})

luggagesMarkDone.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/mark-done',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3974
 * @route '/api/admin/luggages/{id}/mark-done'
 */
luggagesMarkDone.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesMarkDone.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3974
 * @route '/api/admin/luggages/{id}/mark-done'
 */
luggagesMarkDone.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkDone.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3974
 * @route '/api/admin/luggages/{id}/mark-done'
 */
    const luggagesMarkDoneForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesMarkDone.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkDone
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3974
 * @route '/api/admin/luggages/{id}/mark-done'
 */
        luggagesMarkDoneForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesMarkDone.url(args, options),
            method: 'post',
        })
    
    luggagesMarkDone.form = luggagesMarkDoneForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkCanceled
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4002
 * @route '/api/admin/luggages/{id}/mark-canceled'
 */
export const luggagesMarkCanceled = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkCanceled.url(args, options),
    method: 'post',
})

luggagesMarkCanceled.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/mark-canceled',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkCanceled
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4002
 * @route '/api/admin/luggages/{id}/mark-canceled'
 */
luggagesMarkCanceled.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesMarkCanceled.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkCanceled
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4002
 * @route '/api/admin/luggages/{id}/mark-canceled'
 */
luggagesMarkCanceled.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesMarkCanceled.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkCanceled
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4002
 * @route '/api/admin/luggages/{id}/mark-canceled'
 */
    const luggagesMarkCanceledForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesMarkCanceled.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesMarkCanceled
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4002
 * @route '/api/admin/luggages/{id}/mark-canceled'
 */
        luggagesMarkCanceledForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesMarkCanceled.url(args, options),
            method: 'post',
        })
    
    luggagesMarkCanceled.form = luggagesMarkCanceledForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
export const luggagesTracking = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggagesTracking.url(args, options),
    method: 'get',
})

luggagesTracking.definition = {
    methods: ["get","head"],
    url: '/api/admin/luggages/{id}/tracking',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
luggagesTracking.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesTracking.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
luggagesTracking.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggagesTracking.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
luggagesTracking.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: luggagesTracking.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
    const luggagesTrackingForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: luggagesTracking.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
        luggagesTrackingForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggagesTracking.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTracking
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4032
 * @route '/api/admin/luggages/{id}/tracking'
 */
        luggagesTrackingForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggagesTracking.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    luggagesTracking.form = luggagesTrackingForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTrackingAdd
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4089
 * @route '/api/admin/luggages/{id}/tracking'
 */
export const luggagesTrackingAdd = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesTrackingAdd.url(args, options),
    method: 'post',
})

luggagesTrackingAdd.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/tracking',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTrackingAdd
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4089
 * @route '/api/admin/luggages/{id}/tracking'
 */
luggagesTrackingAdd.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesTrackingAdd.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTrackingAdd
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4089
 * @route '/api/admin/luggages/{id}/tracking'
 */
luggagesTrackingAdd.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggagesTrackingAdd.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTrackingAdd
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4089
 * @route '/api/admin/luggages/{id}/tracking'
 */
    const luggagesTrackingAddForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesTrackingAdd.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesTrackingAdd
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4089
 * @route '/api/admin/luggages/{id}/tracking'
 */
        luggagesTrackingAddForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesTrackingAdd.url(args, options),
            method: 'post',
        })
    
    luggagesTrackingAdd.form = luggagesTrackingAddForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
export const luggageIncidentsIndex = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageIncidentsIndex.url(args, options),
    method: 'get',
})

luggageIncidentsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/luggages/{id}/incidents',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
luggageIncidentsIndex.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggageIncidentsIndex.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
luggageIncidentsIndex.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: luggageIncidentsIndex.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
luggageIncidentsIndex.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: luggageIncidentsIndex.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
    const luggageIncidentsIndexForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: luggageIncidentsIndex.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
        luggageIncidentsIndexForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageIncidentsIndex.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4121
 * @route '/api/admin/luggages/{id}/incidents'
 */
        luggageIncidentsIndexForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: luggageIncidentsIndex.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    luggageIncidentsIndex.form = luggageIncidentsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentStore
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4166
 * @route '/api/admin/luggages/{id}/incidents'
 */
export const luggageIncidentStore = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageIncidentStore.url(args, options),
    method: 'post',
})

luggageIncidentStore.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/{id}/incidents',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentStore
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4166
 * @route '/api/admin/luggages/{id}/incidents'
 */
luggageIncidentStore.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggageIncidentStore.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentStore
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4166
 * @route '/api/admin/luggages/{id}/incidents'
 */
luggageIncidentStore.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageIncidentStore.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentStore
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4166
 * @route '/api/admin/luggages/{id}/incidents'
 */
    const luggageIncidentStoreForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageIncidentStore.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentStore
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4166
 * @route '/api/admin/luggages/{id}/incidents'
 */
        luggageIncidentStoreForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageIncidentStore.url(args, options),
            method: 'post',
        })
    
    luggageIncidentStore.form = luggageIncidentStoreForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentUpdate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4301
 * @route '/api/admin/luggages/incidents/{incidentId}'
 */
export const luggageIncidentUpdate = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: luggageIncidentUpdate.url(args, options),
    method: 'patch',
})

luggageIncidentUpdate.definition = {
    methods: ["patch"],
    url: '/api/admin/luggages/incidents/{incidentId}',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentUpdate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4301
 * @route '/api/admin/luggages/incidents/{incidentId}'
 */
luggageIncidentUpdate.url = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { incidentId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    incidentId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        incidentId: args.incidentId,
                }

    return luggageIncidentUpdate.definition.url
            .replace('{incidentId}', parsedArgs.incidentId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentUpdate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4301
 * @route '/api/admin/luggages/incidents/{incidentId}'
 */
luggageIncidentUpdate.patch = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: luggageIncidentUpdate.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentUpdate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4301
 * @route '/api/admin/luggages/incidents/{incidentId}'
 */
    const luggageIncidentUpdateForm = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageIncidentUpdate.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentUpdate
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4301
 * @route '/api/admin/luggages/incidents/{incidentId}'
 */
        luggageIncidentUpdateForm.patch = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageIncidentUpdate.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    luggageIncidentUpdate.form = luggageIncidentUpdateForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentClaim
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4408
 * @route '/api/admin/luggages/incidents/{incidentId}/claim'
 */
export const luggageIncidentClaim = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageIncidentClaim.url(args, options),
    method: 'post',
})

luggageIncidentClaim.definition = {
    methods: ["post"],
    url: '/api/admin/luggages/incidents/{incidentId}/claim',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentClaim
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4408
 * @route '/api/admin/luggages/incidents/{incidentId}/claim'
 */
luggageIncidentClaim.url = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { incidentId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    incidentId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        incidentId: args.incidentId,
                }

    return luggageIncidentClaim.definition.url
            .replace('{incidentId}', parsedArgs.incidentId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentClaim
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4408
 * @route '/api/admin/luggages/incidents/{incidentId}/claim'
 */
luggageIncidentClaim.post = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: luggageIncidentClaim.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentClaim
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4408
 * @route '/api/admin/luggages/incidents/{incidentId}/claim'
 */
    const luggageIncidentClaimForm = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggageIncidentClaim.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggageIncidentClaim
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4408
 * @route '/api/admin/luggages/incidents/{incidentId}/claim'
 */
        luggageIncidentClaimForm.post = (args: { incidentId: string | number } | [incidentId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggageIncidentClaim.url(args, options),
            method: 'post',
        })
    
    luggageIncidentClaim.form = luggageIncidentClaimForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3835
 * @route '/api/admin/luggages/{id}'
 */
export const luggagesDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggagesDelete.url(args, options),
    method: 'delete',
})

luggagesDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/luggages/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3835
 * @route '/api/admin/luggages/{id}'
 */
luggagesDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return luggagesDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3835
 * @route '/api/admin/luggages/{id}'
 */
luggagesDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: luggagesDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3835
 * @route '/api/admin/luggages/{id}'
 */
    const luggagesDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: luggagesDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::luggagesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:3835
 * @route '/api/admin/luggages/{id}'
 */
        luggagesDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: luggagesDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    luggagesDelete.form = luggagesDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
export const assignmentsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: assignmentsIndex.url(options),
    method: 'get',
})

assignmentsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/assignments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
assignmentsIndex.url = (options?: RouteQueryOptions) => {
    return assignmentsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
assignmentsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: assignmentsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
assignmentsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: assignmentsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
    const assignmentsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: assignmentsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
        assignmentsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: assignmentsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4524
 * @route '/api/admin/assignments'
 */
        assignmentsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: assignmentsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    assignmentsIndex.form = assignmentsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsConflicts
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4632
 * @route '/api/admin/assignments/conflicts'
 */
export const assignmentsConflicts = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsConflicts.url(options),
    method: 'post',
})

assignmentsConflicts.definition = {
    methods: ["post"],
    url: '/api/admin/assignments/conflicts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsConflicts
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4632
 * @route '/api/admin/assignments/conflicts'
 */
assignmentsConflicts.url = (options?: RouteQueryOptions) => {
    return assignmentsConflicts.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsConflicts
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4632
 * @route '/api/admin/assignments/conflicts'
 */
assignmentsConflicts.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsConflicts.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsConflicts
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4632
 * @route '/api/admin/assignments/conflicts'
 */
    const assignmentsConflictsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: assignmentsConflicts.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsConflicts
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4632
 * @route '/api/admin/assignments/conflicts'
 */
        assignmentsConflictsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: assignmentsConflicts.url(options),
            method: 'post',
        })
    
    assignmentsConflicts.form = assignmentsConflictsForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4656
 * @route '/api/admin/assignments'
 */
export const assignmentsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsSave.url(options),
    method: 'post',
})

assignmentsSave.definition = {
    methods: ["post"],
    url: '/api/admin/assignments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4656
 * @route '/api/admin/assignments'
 */
assignmentsSave.url = (options?: RouteQueryOptions) => {
    return assignmentsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4656
 * @route '/api/admin/assignments'
 */
assignmentsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4656
 * @route '/api/admin/assignments'
 */
    const assignmentsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: assignmentsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4656
 * @route '/api/admin/assignments'
 */
        assignmentsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: assignmentsSave.url(options),
            method: 'post',
        })
    
    assignmentsSave.form = assignmentsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4845
 * @route '/api/admin/assignments/bulk-delete'
 */
export const assignmentsBulkDelete = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsBulkDelete.url(options),
    method: 'post',
})

assignmentsBulkDelete.definition = {
    methods: ["post"],
    url: '/api/admin/assignments/bulk-delete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4845
 * @route '/api/admin/assignments/bulk-delete'
 */
assignmentsBulkDelete.url = (options?: RouteQueryOptions) => {
    return assignmentsBulkDelete.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4845
 * @route '/api/admin/assignments/bulk-delete'
 */
assignmentsBulkDelete.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: assignmentsBulkDelete.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4845
 * @route '/api/admin/assignments/bulk-delete'
 */
    const assignmentsBulkDeleteForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: assignmentsBulkDelete.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsBulkDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4845
 * @route '/api/admin/assignments/bulk-delete'
 */
        assignmentsBulkDeleteForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: assignmentsBulkDelete.url(options),
            method: 'post',
        })
    
    assignmentsBulkDelete.form = assignmentsBulkDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4833
 * @route '/api/admin/assignments/{id}'
 */
export const assignmentsDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: assignmentsDelete.url(args, options),
    method: 'delete',
})

assignmentsDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/assignments/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4833
 * @route '/api/admin/assignments/{id}'
 */
assignmentsDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return assignmentsDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4833
 * @route '/api/admin/assignments/{id}'
 */
assignmentsDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: assignmentsDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4833
 * @route '/api/admin/assignments/{id}'
 */
    const assignmentsDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: assignmentsDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::assignmentsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4833
 * @route '/api/admin/assignments/{id}'
 */
        assignmentsDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: assignmentsDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    assignmentsDelete.form = assignmentsDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
export const customerBagasiIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerBagasiIndex.url(options),
    method: 'get',
})

customerBagasiIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/customer-bagasi',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
customerBagasiIndex.url = (options?: RouteQueryOptions) => {
    return customerBagasiIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
customerBagasiIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerBagasiIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
customerBagasiIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: customerBagasiIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
    const customerBagasiIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: customerBagasiIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
        customerBagasiIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerBagasiIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4867
 * @route '/api/admin/customer-bagasi'
 */
        customerBagasiIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerBagasiIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    customerBagasiIndex.form = customerBagasiIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4904
 * @route '/api/admin/customer-bagasi'
 */
export const customerBagasiSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customerBagasiSave.url(options),
    method: 'post',
})

customerBagasiSave.definition = {
    methods: ["post"],
    url: '/api/admin/customer-bagasi',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4904
 * @route '/api/admin/customer-bagasi'
 */
customerBagasiSave.url = (options?: RouteQueryOptions) => {
    return customerBagasiSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4904
 * @route '/api/admin/customer-bagasi'
 */
customerBagasiSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customerBagasiSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4904
 * @route '/api/admin/customer-bagasi'
 */
    const customerBagasiSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customerBagasiSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4904
 * @route '/api/admin/customer-bagasi'
 */
        customerBagasiSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customerBagasiSave.url(options),
            method: 'post',
        })
    
    customerBagasiSave.form = customerBagasiSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4973
 * @route '/api/admin/customer-bagasi/{id}'
 */
export const customerBagasiDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customerBagasiDelete.url(args, options),
    method: 'delete',
})

customerBagasiDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/customer-bagasi/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4973
 * @route '/api/admin/customer-bagasi/{id}'
 */
customerBagasiDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return customerBagasiDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4973
 * @route '/api/admin/customer-bagasi/{id}'
 */
customerBagasiDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customerBagasiDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4973
 * @route '/api/admin/customer-bagasi/{id}'
 */
    const customerBagasiDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customerBagasiDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerBagasiDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4973
 * @route '/api/admin/customer-bagasi/{id}'
 */
        customerBagasiDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customerBagasiDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    customerBagasiDelete.form = customerBagasiDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
export const customerCharterIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerCharterIndex.url(options),
    method: 'get',
})

customerCharterIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/customer-charter',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
customerCharterIndex.url = (options?: RouteQueryOptions) => {
    return customerCharterIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
customerCharterIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: customerCharterIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
customerCharterIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: customerCharterIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
    const customerCharterIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: customerCharterIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
        customerCharterIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerCharterIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:4987
 * @route '/api/admin/customer-charter'
 */
        customerCharterIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: customerCharterIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    customerCharterIndex.form = customerCharterIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5034
 * @route '/api/admin/customer-charter'
 */
export const customerCharterSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customerCharterSave.url(options),
    method: 'post',
})

customerCharterSave.definition = {
    methods: ["post"],
    url: '/api/admin/customer-charter',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5034
 * @route '/api/admin/customer-charter'
 */
customerCharterSave.url = (options?: RouteQueryOptions) => {
    return customerCharterSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5034
 * @route '/api/admin/customer-charter'
 */
customerCharterSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: customerCharterSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5034
 * @route '/api/admin/customer-charter'
 */
    const customerCharterSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customerCharterSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5034
 * @route '/api/admin/customer-charter'
 */
        customerCharterSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customerCharterSave.url(options),
            method: 'post',
        })
    
    customerCharterSave.form = customerCharterSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5103
 * @route '/api/admin/customer-charter/{id}'
 */
export const customerCharterDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customerCharterDelete.url(args, options),
    method: 'delete',
})

customerCharterDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/customer-charter/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5103
 * @route '/api/admin/customer-charter/{id}'
 */
customerCharterDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return customerCharterDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5103
 * @route '/api/admin/customer-charter/{id}'
 */
customerCharterDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: customerCharterDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5103
 * @route '/api/admin/customer-charter/{id}'
 */
    const customerCharterDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: customerCharterDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::customerCharterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5103
 * @route '/api/admin/customer-charter/{id}'
 */
        customerCharterDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: customerCharterDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    customerCharterDelete.form = customerCharterDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
export const charterRoutesMasterIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: charterRoutesMasterIndex.url(options),
    method: 'get',
})

charterRoutesMasterIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/charter-routes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
charterRoutesMasterIndex.url = (options?: RouteQueryOptions) => {
    return charterRoutesMasterIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
charterRoutesMasterIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: charterRoutesMasterIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
charterRoutesMasterIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: charterRoutesMasterIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
    const charterRoutesMasterIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: charterRoutesMasterIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
        charterRoutesMasterIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: charterRoutesMasterIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5117
 * @route '/api/admin/charter-routes'
 */
        charterRoutesMasterIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: charterRoutesMasterIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    charterRoutesMasterIndex.form = charterRoutesMasterIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5168
 * @route '/api/admin/charter-routes'
 */
export const charterRoutesMasterSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: charterRoutesMasterSave.url(options),
    method: 'post',
})

charterRoutesMasterSave.definition = {
    methods: ["post"],
    url: '/api/admin/charter-routes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5168
 * @route '/api/admin/charter-routes'
 */
charterRoutesMasterSave.url = (options?: RouteQueryOptions) => {
    return charterRoutesMasterSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5168
 * @route '/api/admin/charter-routes'
 */
charterRoutesMasterSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: charterRoutesMasterSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5168
 * @route '/api/admin/charter-routes'
 */
    const charterRoutesMasterSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: charterRoutesMasterSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5168
 * @route '/api/admin/charter-routes'
 */
        charterRoutesMasterSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: charterRoutesMasterSave.url(options),
            method: 'post',
        })
    
    charterRoutesMasterSave.form = charterRoutesMasterSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5220
 * @route '/api/admin/charter-routes/{id}'
 */
export const charterRoutesMasterDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: charterRoutesMasterDelete.url(args, options),
    method: 'delete',
})

charterRoutesMasterDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/charter-routes/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5220
 * @route '/api/admin/charter-routes/{id}'
 */
charterRoutesMasterDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return charterRoutesMasterDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5220
 * @route '/api/admin/charter-routes/{id}'
 */
charterRoutesMasterDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: charterRoutesMasterDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5220
 * @route '/api/admin/charter-routes/{id}'
 */
    const charterRoutesMasterDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: charterRoutesMasterDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::charterRoutesMasterDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5220
 * @route '/api/admin/charter-routes/{id}'
 */
        charterRoutesMasterDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: charterRoutesMasterDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    charterRoutesMasterDelete.form = charterRoutesMasterDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
export const unitsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unitsIndex.url(options),
    method: 'get',
})

unitsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/units',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
unitsIndex.url = (options?: RouteQueryOptions) => {
    return unitsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
unitsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: unitsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
unitsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: unitsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
    const unitsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: unitsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
        unitsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unitsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::unitsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5233
 * @route '/api/admin/units'
 */
        unitsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: unitsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    unitsIndex.form = unitsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
export const armadasIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasIndex.url(options),
    method: 'get',
})

armadasIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/armadas',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
armadasIndex.url = (options?: RouteQueryOptions) => {
    return armadasIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
armadasIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
armadasIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: armadasIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
    const armadasIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: armadasIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
        armadasIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5483
 * @route '/api/admin/armadas'
 */
        armadasIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    armadasIndex.form = armadasIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
export const armadasShow = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasShow.url(args, options),
    method: 'get',
})

armadasShow.definition = {
    methods: ["get","head"],
    url: '/api/admin/armadas/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
armadasShow.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return armadasShow.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
armadasShow.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: armadasShow.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
armadasShow.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: armadasShow.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
    const armadasShowForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: armadasShow.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
        armadasShowForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasShow.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasShow
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5904
 * @route '/api/admin/armadas/{id}'
 */
        armadasShowForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: armadasShow.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    armadasShow.form = armadasShowForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5732
 * @route '/api/admin/armadas'
 */
export const armadasSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: armadasSave.url(options),
    method: 'post',
})

armadasSave.definition = {
    methods: ["post"],
    url: '/api/admin/armadas',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5732
 * @route '/api/admin/armadas'
 */
armadasSave.url = (options?: RouteQueryOptions) => {
    return armadasSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5732
 * @route '/api/admin/armadas'
 */
armadasSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: armadasSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5732
 * @route '/api/admin/armadas'
 */
    const armadasSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: armadasSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5732
 * @route '/api/admin/armadas'
 */
        armadasSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: armadasSave.url(options),
            method: 'post',
        })
    
    armadasSave.form = armadasSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5858
 * @route '/api/admin/armadas/{id}'
 */
export const armadasDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: armadasDelete.url(args, options),
    method: 'delete',
})

armadasDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/armadas/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5858
 * @route '/api/admin/armadas/{id}'
 */
armadasDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return armadasDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5858
 * @route '/api/admin/armadas/{id}'
 */
armadasDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: armadasDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5858
 * @route '/api/admin/armadas/{id}'
 */
    const armadasDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: armadasDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::armadasDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5858
 * @route '/api/admin/armadas/{id}'
 */
        armadasDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: armadasDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    armadasDelete.form = armadasDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
export const poolOptionsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolOptionsIndex.url(options),
    method: 'get',
})

poolOptionsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/pools/options',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
poolOptionsIndex.url = (options?: RouteQueryOptions) => {
    return poolOptionsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
poolOptionsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolOptionsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
poolOptionsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poolOptionsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
    const poolOptionsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: poolOptionsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
        poolOptionsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolOptionsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolOptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6072
 * @route '/api/admin/pools/options'
 */
        poolOptionsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolOptionsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    poolOptionsIndex.form = poolOptionsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
export const poolsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolsIndex.url(options),
    method: 'get',
})

poolsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/pools',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
poolsIndex.url = (options?: RouteQueryOptions) => {
    return poolsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
poolsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
poolsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poolsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
    const poolsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: poolsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
        poolsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6055
 * @route '/api/admin/pools'
 */
        poolsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    poolsIndex.form = poolsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
export const poolsExport = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolsExport.url(options),
    method: 'get',
})

poolsExport.definition = {
    methods: ["get","head"],
    url: '/api/admin/pools/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
poolsExport.url = (options?: RouteQueryOptions) => {
    return poolsExport.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
poolsExport.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: poolsExport.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
poolsExport.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: poolsExport.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
    const poolsExportForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: poolsExport.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
        poolsExportForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolsExport.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsExport
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6077
 * @route '/api/admin/pools/export'
 */
        poolsExportForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: poolsExport.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    poolsExport.form = poolsExportForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6604
 * @route '/api/admin/pools'
 */
export const poolsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolsSave.url(options),
    method: 'post',
})

poolsSave.definition = {
    methods: ["post"],
    url: '/api/admin/pools',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6604
 * @route '/api/admin/pools'
 */
poolsSave.url = (options?: RouteQueryOptions) => {
    return poolsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6604
 * @route '/api/admin/pools'
 */
poolsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6604
 * @route '/api/admin/pools'
 */
    const poolsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: poolsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6604
 * @route '/api/admin/pools'
 */
        poolsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: poolsSave.url(options),
            method: 'post',
        })
    
    poolsSave.form = poolsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6758
 * @route '/api/admin/pools/{id}'
 */
export const poolsDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: poolsDelete.url(args, options),
    method: 'delete',
})

poolsDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/pools/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6758
 * @route '/api/admin/pools/{id}'
 */
poolsDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return poolsDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6758
 * @route '/api/admin/pools/{id}'
 */
poolsDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: poolsDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6758
 * @route '/api/admin/pools/{id}'
 */
    const poolsDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: poolsDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6758
 * @route '/api/admin/pools/{id}'
 */
        poolsDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: poolsDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    poolsDelete.form = poolsDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/api/admin/tenant/switch'
 */
const tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.url(options),
    method: 'post',
})

tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.definition = {
    methods: ["post"],
    url: '/api/admin/tenant/switch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/api/admin/tenant/switch'
 */
tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.url = (options?: RouteQueryOptions) => {
    return tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/api/admin/tenant/switch'
 */
tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/api/admin/tenant/switch'
 */
    const tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/api/admin/tenant/switch'
 */
        tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.url(options),
            method: 'post',
        })
    
    tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8.form = tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/admin/tenant/switch'
 */
const tenantSwitch5430bb26d1fd781ffe7c736bf148c040 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantSwitch5430bb26d1fd781ffe7c736bf148c040.url(options),
    method: 'post',
})

tenantSwitch5430bb26d1fd781ffe7c736bf148c040.definition = {
    methods: ["post"],
    url: '/admin/tenant/switch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/admin/tenant/switch'
 */
tenantSwitch5430bb26d1fd781ffe7c736bf148c040.url = (options?: RouteQueryOptions) => {
    return tenantSwitch5430bb26d1fd781ffe7c736bf148c040.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/admin/tenant/switch'
 */
tenantSwitch5430bb26d1fd781ffe7c736bf148c040.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantSwitch5430bb26d1fd781ffe7c736bf148c040.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/admin/tenant/switch'
 */
    const tenantSwitch5430bb26d1fd781ffe7c736bf148c040Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantSwitch5430bb26d1fd781ffe7c736bf148c040.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5991
 * @route '/admin/tenant/switch'
 */
        tenantSwitch5430bb26d1fd781ffe7c736bf148c040Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantSwitch5430bb26d1fd781ffe7c736bf148c040.url(options),
            method: 'post',
        })
    
    tenantSwitch5430bb26d1fd781ffe7c736bf148c040.form = tenantSwitch5430bb26d1fd781ffe7c736bf148c040Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::tenantSwitch, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `tenantSwitch['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const tenantSwitch = {
    '/api/admin/tenant/switch': tenantSwitchffd0fccc8d99bfd09c18a8944d1d2ab8,
    '/admin/tenant/switch': tenantSwitch5430bb26d1fd781ffe7c736bf148c040,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/api/admin/pool/switch'
 */
const poolSwitch3b41df504fdbe764e30773ba9f8450f3 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolSwitch3b41df504fdbe764e30773ba9f8450f3.url(options),
    method: 'post',
})

poolSwitch3b41df504fdbe764e30773ba9f8450f3.definition = {
    methods: ["post"],
    url: '/api/admin/pool/switch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/api/admin/pool/switch'
 */
poolSwitch3b41df504fdbe764e30773ba9f8450f3.url = (options?: RouteQueryOptions) => {
    return poolSwitch3b41df504fdbe764e30773ba9f8450f3.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/api/admin/pool/switch'
 */
poolSwitch3b41df504fdbe764e30773ba9f8450f3.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolSwitch3b41df504fdbe764e30773ba9f8450f3.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/api/admin/pool/switch'
 */
    const poolSwitch3b41df504fdbe764e30773ba9f8450f3Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: poolSwitch3b41df504fdbe764e30773ba9f8450f3.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/api/admin/pool/switch'
 */
        poolSwitch3b41df504fdbe764e30773ba9f8450f3Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: poolSwitch3b41df504fdbe764e30773ba9f8450f3.url(options),
            method: 'post',
        })
    
    poolSwitch3b41df504fdbe764e30773ba9f8450f3.form = poolSwitch3b41df504fdbe764e30773ba9f8450f3Form
    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/admin/pool/switch'
 */
const poolSwitcha6268d058bbc6df31c48402865e1e140 = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolSwitcha6268d058bbc6df31c48402865e1e140.url(options),
    method: 'post',
})

poolSwitcha6268d058bbc6df31c48402865e1e140.definition = {
    methods: ["post"],
    url: '/admin/pool/switch',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/admin/pool/switch'
 */
poolSwitcha6268d058bbc6df31c48402865e1e140.url = (options?: RouteQueryOptions) => {
    return poolSwitcha6268d058bbc6df31c48402865e1e140.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/admin/pool/switch'
 */
poolSwitcha6268d058bbc6df31c48402865e1e140.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: poolSwitcha6268d058bbc6df31c48402865e1e140.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/admin/pool/switch'
 */
    const poolSwitcha6268d058bbc6df31c48402865e1e140Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: poolSwitcha6268d058bbc6df31c48402865e1e140.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:5943
 * @route '/admin/pool/switch'
 */
        poolSwitcha6268d058bbc6df31c48402865e1e140Form.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: poolSwitcha6268d058bbc6df31c48402865e1e140.url(options),
            method: 'post',
        })
    
    poolSwitcha6268d058bbc6df31c48402865e1e140.form = poolSwitcha6268d058bbc6df31c48402865e1e140Form

/**
* Multiple routes resolve to \App\Http\Controllers\Api\AdminOpsApiController::poolSwitch, so this export is a
* dictionary keyed by URI rather than a callable. Call a specific route with `poolSwitch['<uri>'](...)`,
* or import the route by name from your generated `routes/` directory.
*/
export const poolSwitch = {
    '/api/admin/pool/switch': poolSwitch3b41df504fdbe764e30773ba9f8450f3,
    '/admin/pool/switch': poolSwitcha6268d058bbc6df31c48402865e1e140,
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
export const usersIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: usersIndex.url(options),
    method: 'get',
})

usersIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/users',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
usersIndex.url = (options?: RouteQueryOptions) => {
    return usersIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
usersIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: usersIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
usersIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: usersIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
    const usersIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: usersIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
        usersIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: usersIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6961
 * @route '/api/admin/users'
 */
        usersIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: usersIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    usersIndex.form = usersIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7218
 * @route '/api/admin/users'
 */
export const usersSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersSave.url(options),
    method: 'post',
})

usersSave.definition = {
    methods: ["post"],
    url: '/api/admin/users',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7218
 * @route '/api/admin/users'
 */
usersSave.url = (options?: RouteQueryOptions) => {
    return usersSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7218
 * @route '/api/admin/users'
 */
usersSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7218
 * @route '/api/admin/users'
 */
    const usersSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usersSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7218
 * @route '/api/admin/users'
 */
        usersSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usersSave.url(options),
            method: 'post',
        })
    
    usersSave.form = usersSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
export const userInvitationsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: userInvitationsIndex.url(options),
    method: 'get',
})

userInvitationsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/users/invitations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
userInvitationsIndex.url = (options?: RouteQueryOptions) => {
    return userInvitationsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
userInvitationsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: userInvitationsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
userInvitationsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: userInvitationsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
    const userInvitationsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: userInvitationsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
        userInvitationsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: userInvitationsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7072
 * @route '/api/admin/users/invitations'
 */
        userInvitationsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: userInvitationsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    userInvitationsIndex.form = userInvitationsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7088
 * @route '/api/admin/users/invitations'
 */
export const userInvitationsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: userInvitationsSave.url(options),
    method: 'post',
})

userInvitationsSave.definition = {
    methods: ["post"],
    url: '/api/admin/users/invitations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7088
 * @route '/api/admin/users/invitations'
 */
userInvitationsSave.url = (options?: RouteQueryOptions) => {
    return userInvitationsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7088
 * @route '/api/admin/users/invitations'
 */
userInvitationsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: userInvitationsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7088
 * @route '/api/admin/users/invitations'
 */
    const userInvitationsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: userInvitationsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7088
 * @route '/api/admin/users/invitations'
 */
        userInvitationsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: userInvitationsSave.url(options),
            method: 'post',
        })
    
    userInvitationsSave.form = userInvitationsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsResend
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7164
 * @route '/api/admin/users/invitations/{id}/resend'
 */
export const userInvitationsResend = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: userInvitationsResend.url(args, options),
    method: 'post',
})

userInvitationsResend.definition = {
    methods: ["post"],
    url: '/api/admin/users/invitations/{id}/resend',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsResend
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7164
 * @route '/api/admin/users/invitations/{id}/resend'
 */
userInvitationsResend.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return userInvitationsResend.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsResend
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7164
 * @route '/api/admin/users/invitations/{id}/resend'
 */
userInvitationsResend.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: userInvitationsResend.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsResend
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7164
 * @route '/api/admin/users/invitations/{id}/resend'
 */
    const userInvitationsResendForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: userInvitationsResend.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsResend
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7164
 * @route '/api/admin/users/invitations/{id}/resend'
 */
        userInvitationsResendForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: userInvitationsResend.url(args, options),
            method: 'post',
        })
    
    userInvitationsResend.form = userInvitationsResendForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7193
 * @route '/api/admin/users/invitations/{id}'
 */
export const userInvitationsDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: userInvitationsDelete.url(args, options),
    method: 'delete',
})

userInvitationsDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/users/invitations/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7193
 * @route '/api/admin/users/invitations/{id}'
 */
userInvitationsDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return userInvitationsDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7193
 * @route '/api/admin/users/invitations/{id}'
 */
userInvitationsDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: userInvitationsDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7193
 * @route '/api/admin/users/invitations/{id}'
 */
    const userInvitationsDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: userInvitationsDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::userInvitationsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7193
 * @route '/api/admin/users/invitations/{id}'
 */
        userInvitationsDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: userInvitationsDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    userInvitationsDelete.form = userInvitationsDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersVerify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7494
 * @route '/api/admin/users/{id}/verify'
 */
export const usersVerify = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersVerify.url(args, options),
    method: 'post',
})

usersVerify.definition = {
    methods: ["post"],
    url: '/api/admin/users/{id}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersVerify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7494
 * @route '/api/admin/users/{id}/verify'
 */
usersVerify.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return usersVerify.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersVerify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7494
 * @route '/api/admin/users/{id}/verify'
 */
usersVerify.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersVerify.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersVerify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7494
 * @route '/api/admin/users/{id}/verify'
 */
    const usersVerifyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usersVerify.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersVerify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7494
 * @route '/api/admin/users/{id}/verify'
 */
        usersVerifyForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usersVerify.url(args, options),
            method: 'post',
        })
    
    usersVerify.form = usersVerifyForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersUnverify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7517
 * @route '/api/admin/users/{id}/unverify'
 */
export const usersUnverify = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersUnverify.url(args, options),
    method: 'post',
})

usersUnverify.definition = {
    methods: ["post"],
    url: '/api/admin/users/{id}/unverify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersUnverify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7517
 * @route '/api/admin/users/{id}/unverify'
 */
usersUnverify.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return usersUnverify.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersUnverify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7517
 * @route '/api/admin/users/{id}/unverify'
 */
usersUnverify.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersUnverify.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersUnverify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7517
 * @route '/api/admin/users/{id}/unverify'
 */
    const usersUnverifyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usersUnverify.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersUnverify
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7517
 * @route '/api/admin/users/{id}/unverify'
 */
        usersUnverifyForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usersUnverify.url(args, options),
            method: 'post',
        })
    
    usersUnverify.form = usersUnverifyForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSendVerification
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7542
 * @route '/api/admin/users/{id}/send-verification'
 */
export const usersSendVerification = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersSendVerification.url(args, options),
    method: 'post',
})

usersSendVerification.definition = {
    methods: ["post"],
    url: '/api/admin/users/{id}/send-verification',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSendVerification
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7542
 * @route '/api/admin/users/{id}/send-verification'
 */
usersSendVerification.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return usersSendVerification.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSendVerification
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7542
 * @route '/api/admin/users/{id}/send-verification'
 */
usersSendVerification.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: usersSendVerification.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSendVerification
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7542
 * @route '/api/admin/users/{id}/send-verification'
 */
    const usersSendVerificationForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usersSendVerification.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersSendVerification
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7542
 * @route '/api/admin/users/{id}/send-verification'
 */
        usersSendVerificationForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usersSendVerification.url(args, options),
            method: 'post',
        })
    
    usersSendVerification.form = usersSendVerificationForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7430
 * @route '/api/admin/users/{id}'
 */
export const usersDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: usersDelete.url(args, options),
    method: 'delete',
})

usersDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/users/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7430
 * @route '/api/admin/users/{id}'
 */
usersDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return usersDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7430
 * @route '/api/admin/users/{id}'
 */
usersDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: usersDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7430
 * @route '/api/admin/users/{id}'
 */
    const usersDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: usersDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::usersDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:7430
 * @route '/api/admin/users/{id}'
 */
        usersDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: usersDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    usersDelete.form = usersDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
export const rolesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: rolesIndex.url(options),
    method: 'get',
})

rolesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/roles',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
rolesIndex.url = (options?: RouteQueryOptions) => {
    return rolesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
rolesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: rolesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
rolesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: rolesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
    const rolesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: rolesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
        rolesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: rolesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6777
 * @route '/api/admin/roles'
 */
        rolesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: rolesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    rolesIndex.form = rolesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6793
 * @route '/api/admin/roles'
 */
export const rolesSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rolesSave.url(options),
    method: 'post',
})

rolesSave.definition = {
    methods: ["post"],
    url: '/api/admin/roles',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6793
 * @route '/api/admin/roles'
 */
rolesSave.url = (options?: RouteQueryOptions) => {
    return rolesSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6793
 * @route '/api/admin/roles'
 */
rolesSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: rolesSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6793
 * @route '/api/admin/roles'
 */
    const rolesSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rolesSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6793
 * @route '/api/admin/roles'
 */
        rolesSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rolesSave.url(options),
            method: 'post',
        })
    
    rolesSave.form = rolesSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6924
 * @route '/api/admin/roles/{id}'
 */
export const rolesDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: rolesDelete.url(args, options),
    method: 'delete',
})

rolesDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/roles/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6924
 * @route '/api/admin/roles/{id}'
 */
rolesDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return rolesDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6924
 * @route '/api/admin/roles/{id}'
 */
rolesDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: rolesDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6924
 * @route '/api/admin/roles/{id}'
 */
    const rolesDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: rolesDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::rolesDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:6924
 * @route '/api/admin/roles/{id}'
 */
        rolesDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: rolesDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    rolesDelete.form = rolesDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
export const tenantsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantsIndex.url(options),
    method: 'get',
})

tenantsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/tenants',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
tenantsIndex.url = (options?: RouteQueryOptions) => {
    return tenantsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
tenantsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
tenantsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tenantsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
    const tenantsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tenantsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
        tenantsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:11929
 * @route '/api/admin/tenants'
 */
        tenantsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tenantsIndex.form = tenantsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12032
 * @route '/api/admin/tenants'
 */
export const tenantsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsSave.url(options),
    method: 'post',
})

tenantsSave.definition = {
    methods: ["post"],
    url: '/api/admin/tenants',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12032
 * @route '/api/admin/tenants'
 */
tenantsSave.url = (options?: RouteQueryOptions) => {
    return tenantsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12032
 * @route '/api/admin/tenants'
 */
tenantsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12032
 * @route '/api/admin/tenants'
 */
    const tenantsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12032
 * @route '/api/admin/tenants'
 */
        tenantsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantsSave.url(options),
            method: 'post',
        })
    
    tenantsSave.form = tenantsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
export const tenantsDeletionPreview = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantsDeletionPreview.url(args, options),
    method: 'get',
})

tenantsDeletionPreview.definition = {
    methods: ["get","head"],
    url: '/api/admin/tenants/{id}/deletion-preview',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
tenantsDeletionPreview.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return tenantsDeletionPreview.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
tenantsDeletionPreview.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantsDeletionPreview.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
tenantsDeletionPreview.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tenantsDeletionPreview.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
    const tenantsDeletionPreviewForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tenantsDeletionPreview.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
        tenantsDeletionPreviewForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantsDeletionPreview.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDeletionPreview
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12120
 * @route '/api/admin/tenants/{id}/deletion-preview'
 */
        tenantsDeletionPreviewForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantsDeletionPreview.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tenantsDeletionPreview.form = tenantsDeletionPreviewForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsArchive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12133
 * @route '/api/admin/tenants/{id}/archive'
 */
export const tenantsArchive = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsArchive.url(args, options),
    method: 'post',
})

tenantsArchive.definition = {
    methods: ["post"],
    url: '/api/admin/tenants/{id}/archive',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsArchive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12133
 * @route '/api/admin/tenants/{id}/archive'
 */
tenantsArchive.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return tenantsArchive.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsArchive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12133
 * @route '/api/admin/tenants/{id}/archive'
 */
tenantsArchive.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsArchive.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsArchive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12133
 * @route '/api/admin/tenants/{id}/archive'
 */
    const tenantsArchiveForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantsArchive.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsArchive
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12133
 * @route '/api/admin/tenants/{id}/archive'
 */
        tenantsArchiveForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantsArchive.url(args, options),
            method: 'post',
        })
    
    tenantsArchive.form = tenantsArchiveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsPurge
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12149
 * @route '/api/admin/tenants/{id}/purge'
 */
export const tenantsPurge = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsPurge.url(args, options),
    method: 'post',
})

tenantsPurge.definition = {
    methods: ["post"],
    url: '/api/admin/tenants/{id}/purge',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsPurge
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12149
 * @route '/api/admin/tenants/{id}/purge'
 */
tenantsPurge.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return tenantsPurge.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsPurge
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12149
 * @route '/api/admin/tenants/{id}/purge'
 */
tenantsPurge.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantsPurge.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsPurge
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12149
 * @route '/api/admin/tenants/{id}/purge'
 */
    const tenantsPurgeForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantsPurge.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsPurge
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12149
 * @route '/api/admin/tenants/{id}/purge'
 */
        tenantsPurgeForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantsPurge.url(args, options),
            method: 'post',
        })
    
    tenantsPurge.form = tenantsPurgeForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12115
 * @route '/api/admin/tenants/{id}'
 */
export const tenantsDelete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: tenantsDelete.url(args, options),
    method: 'delete',
})

tenantsDelete.definition = {
    methods: ["delete"],
    url: '/api/admin/tenants/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12115
 * @route '/api/admin/tenants/{id}'
 */
tenantsDelete.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return tenantsDelete.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12115
 * @route '/api/admin/tenants/{id}'
 */
tenantsDelete.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: tenantsDelete.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12115
 * @route '/api/admin/tenants/{id}'
 */
    const tenantsDeleteForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantsDelete.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantsDelete
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12115
 * @route '/api/admin/tenants/{id}'
 */
        tenantsDeleteForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantsDelete.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    tenantsDelete.form = tenantsDeleteForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
export const tenantDeletionStatus = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantDeletionStatus.url(args, options),
    method: 'get',
})

tenantDeletionStatus.definition = {
    methods: ["get","head"],
    url: '/api/admin/tenant-deletions/{jobId}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
tenantDeletionStatus.url = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jobId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    jobId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jobId: args.jobId,
                }

    return tenantDeletionStatus.definition.url
            .replace('{jobId}', parsedArgs.jobId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
tenantDeletionStatus.get = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tenantDeletionStatus.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
tenantDeletionStatus.head = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tenantDeletionStatus.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
    const tenantDeletionStatusForm = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tenantDeletionStatus.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
        tenantDeletionStatusForm.get = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantDeletionStatus.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionStatus
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12193
 * @route '/api/admin/tenant-deletions/{jobId}'
 */
        tenantDeletionStatusForm.head = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tenantDeletionStatus.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tenantDeletionStatus.form = tenantDeletionStatusForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionRetry
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12221
 * @route '/api/admin/tenant-deletions/{jobId}/retry'
 */
export const tenantDeletionRetry = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantDeletionRetry.url(args, options),
    method: 'post',
})

tenantDeletionRetry.definition = {
    methods: ["post"],
    url: '/api/admin/tenant-deletions/{jobId}/retry',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionRetry
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12221
 * @route '/api/admin/tenant-deletions/{jobId}/retry'
 */
tenantDeletionRetry.url = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jobId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    jobId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jobId: args.jobId,
                }

    return tenantDeletionRetry.definition.url
            .replace('{jobId}', parsedArgs.jobId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionRetry
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12221
 * @route '/api/admin/tenant-deletions/{jobId}/retry'
 */
tenantDeletionRetry.post = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: tenantDeletionRetry.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionRetry
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12221
 * @route '/api/admin/tenant-deletions/{jobId}/retry'
 */
    const tenantDeletionRetryForm = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: tenantDeletionRetry.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::tenantDeletionRetry
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12221
 * @route '/api/admin/tenant-deletions/{jobId}/retry'
 */
        tenantDeletionRetryForm.post = (args: { jobId: string | number } | [jobId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: tenantDeletionRetry.url(args, options),
            method: 'post',
        })
    
    tenantDeletionRetry.form = tenantDeletionRetryForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
export const subscriptionsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscriptionsIndex.url(options),
    method: 'get',
})

subscriptionsIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/subscriptions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
subscriptionsIndex.url = (options?: RouteQueryOptions) => {
    return subscriptionsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
subscriptionsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: subscriptionsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
subscriptionsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: subscriptionsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
    const subscriptionsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: subscriptionsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
        subscriptionsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: subscriptionsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12242
 * @route '/api/admin/subscriptions'
 */
        subscriptionsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: subscriptionsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    subscriptionsIndex.form = subscriptionsIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12382
 * @route '/api/admin/subscriptions'
 */
export const subscriptionsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subscriptionsSave.url(options),
    method: 'post',
})

subscriptionsSave.definition = {
    methods: ["post"],
    url: '/api/admin/subscriptions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12382
 * @route '/api/admin/subscriptions'
 */
subscriptionsSave.url = (options?: RouteQueryOptions) => {
    return subscriptionsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12382
 * @route '/api/admin/subscriptions'
 */
subscriptionsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: subscriptionsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12382
 * @route '/api/admin/subscriptions'
 */
    const subscriptionsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: subscriptionsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::subscriptionsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12382
 * @route '/api/admin/subscriptions'
 */
        subscriptionsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: subscriptionsSave.url(options),
            method: 'post',
        })
    
    subscriptionsSave.form = subscriptionsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
export const plansIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: plansIndex.url(options),
    method: 'get',
})

plansIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/plans',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
plansIndex.url = (options?: RouteQueryOptions) => {
    return plansIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
plansIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: plansIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
plansIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: plansIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
    const plansIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: plansIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
        plansIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: plansIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12567
 * @route '/api/admin/plans'
 */
        plansIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: plansIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    plansIndex.form = plansIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12688
 * @route '/api/admin/plans'
 */
export const plansSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: plansSave.url(options),
    method: 'post',
})

plansSave.definition = {
    methods: ["post"],
    url: '/api/admin/plans',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12688
 * @route '/api/admin/plans'
 */
plansSave.url = (options?: RouteQueryOptions) => {
    return plansSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12688
 * @route '/api/admin/plans'
 */
plansSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: plansSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12688
 * @route '/api/admin/plans'
 */
    const plansSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: plansSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::plansSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12688
 * @route '/api/admin/plans'
 */
        plansSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: plansSave.url(options),
            method: 'post',
        })
    
    plansSave.form = plansSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
export const invoicesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoicesIndex.url(options),
    method: 'get',
})

invoicesIndex.definition = {
    methods: ["get","head"],
    url: '/api/admin/invoices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
invoicesIndex.url = (options?: RouteQueryOptions) => {
    return invoicesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
invoicesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoicesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
invoicesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: invoicesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
    const invoicesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: invoicesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
        invoicesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoicesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesIndex
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12786
 * @route '/api/admin/invoices'
 */
        invoicesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoicesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    invoicesIndex.form = invoicesIndexForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12929
 * @route '/api/admin/invoices/{id}/mark-paid'
 */
export const invoicesMarkPaid = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: invoicesMarkPaid.url(args, options),
    method: 'post',
})

invoicesMarkPaid.definition = {
    methods: ["post"],
    url: '/api/admin/invoices/{id}/mark-paid',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12929
 * @route '/api/admin/invoices/{id}/mark-paid'
 */
invoicesMarkPaid.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return invoicesMarkPaid.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12929
 * @route '/api/admin/invoices/{id}/mark-paid'
 */
invoicesMarkPaid.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: invoicesMarkPaid.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12929
 * @route '/api/admin/invoices/{id}/mark-paid'
 */
    const invoicesMarkPaidForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: invoicesMarkPaid.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::invoicesMarkPaid
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12929
 * @route '/api/admin/invoices/{id}/mark-paid'
 */
        invoicesMarkPaidForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: invoicesMarkPaid.url(args, options),
            method: 'post',
        })
    
    invoicesMarkPaid.form = invoicesMarkPaidForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
export const paymentSettingsGet = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentSettingsGet.url(options),
    method: 'get',
})

paymentSettingsGet.definition = {
    methods: ["get","head"],
    url: '/api/admin/payment-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
paymentSettingsGet.url = (options?: RouteQueryOptions) => {
    return paymentSettingsGet.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
paymentSettingsGet.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentSettingsGet.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
paymentSettingsGet.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: paymentSettingsGet.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
    const paymentSettingsGetForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: paymentSettingsGet.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
        paymentSettingsGetForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentSettingsGet.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsGet
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12959
 * @route '/api/admin/payment-settings'
 */
        paymentSettingsGetForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentSettingsGet.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    paymentSettingsGet.form = paymentSettingsGetForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12966
 * @route '/api/admin/payment-settings'
 */
export const paymentSettingsSave = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: paymentSettingsSave.url(options),
    method: 'post',
})

paymentSettingsSave.definition = {
    methods: ["post"],
    url: '/api/admin/payment-settings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12966
 * @route '/api/admin/payment-settings'
 */
paymentSettingsSave.url = (options?: RouteQueryOptions) => {
    return paymentSettingsSave.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12966
 * @route '/api/admin/payment-settings'
 */
paymentSettingsSave.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: paymentSettingsSave.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12966
 * @route '/api/admin/payment-settings'
 */
    const paymentSettingsSaveForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: paymentSettingsSave.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::paymentSettingsSave
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:12966
 * @route '/api/admin/payment-settings'
 */
        paymentSettingsSaveForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: paymentSettingsSave.url(options),
            method: 'post',
        })
    
    paymentSettingsSave.form = paymentSettingsSaveForm
/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::scheduleClosure
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:405
 * @route '/api/admin/schedules/{id}/closures'
 */
export const scheduleClosure = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scheduleClosure.url(args, options),
    method: 'post',
})

scheduleClosure.definition = {
    methods: ["post"],
    url: '/api/admin/schedules/{id}/closures',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::scheduleClosure
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:405
 * @route '/api/admin/schedules/{id}/closures'
 */
scheduleClosure.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }


    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return scheduleClosure.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\AdminOpsApiController::scheduleClosure
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:405
 * @route '/api/admin/schedules/{id}/closures'
 */
scheduleClosure.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: scheduleClosure.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::scheduleClosure
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:405
 * @route '/api/admin/schedules/{id}/closures'
 */
    const scheduleClosureForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: scheduleClosure.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\AdminOpsApiController::scheduleClosure
 * @see app/Http/Controllers/Api/AdminOpsApiController.php:405
 * @route '/api/admin/schedules/{id}/closures'
 */
        scheduleClosureForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: scheduleClosure.url(args, options),
            method: 'post',
        })

    scheduleClosure.form = scheduleClosureForm

const AdminOpsApiController = { scheduleClosure, luggageServicesSave, luggageServicesDelete, routesSave, routesDelete, schedulesSave, schedulesDelete, segmentsSave, segmentsDelete, unitsSave, unitsDelete, armadaCategoriesIndex, reportsSummary, reportsBookingsCsv, reportsRevenueCsv, activityLogsIndex, routesIndex, schedulesIndex, driversIndex, driversSave, driversDelete, luggageServicesIndex, luggageRatesIndex, luggageRatesSave, segmentsIndex, segmentsPublicBookingVisibility, customersTemplate, customersImport, customersIndex, customerHistory, customersSave, customersDelete, armadasExport, driversExport, driversShow, chartersIndex, chartersShow, chartersSave, chartersBulkDelete, chartersMarkBopDone, chartersMarkPaid, chartersMarkDone, chartersDelete, luggagesIndex, luggagesSave, luggagesBulkDelete, luggagesBulkStatus, luggagesMarkPaid, luggagesMarkActive, luggagesMarkDone, luggagesMarkCanceled, luggagesTracking, luggagesTrackingAdd, luggageIncidentsIndex, luggageIncidentStore, luggageIncidentUpdate, luggageIncidentClaim, luggagesDelete, assignmentsIndex, assignmentsConflicts, assignmentsSave, assignmentsBulkDelete, assignmentsDelete, customerBagasiIndex, customerBagasiSave, customerBagasiDelete, customerCharterIndex, customerCharterSave, customerCharterDelete, charterRoutesMasterIndex, charterRoutesMasterSave, charterRoutesMasterDelete, unitsIndex, armadasIndex, armadasShow, armadasSave, armadasDelete, poolOptionsIndex, poolsIndex, poolsExport, poolsSave, poolsDelete, tenantSwitch, poolSwitch, usersIndex, usersSave, userInvitationsIndex, userInvitationsSave, userInvitationsResend, userInvitationsDelete, usersVerify, usersUnverify, usersSendVerification, usersDelete, rolesIndex, rolesSave, rolesDelete, tenantsIndex, tenantsSave, tenantsDeletionPreview, tenantsArchive, tenantsPurge, tenantsDelete, tenantDeletionStatus, tenantDeletionRetry, subscriptionsIndex, subscriptionsSave, plansIndex, plansSave, invoicesIndex, invoicesMarkPaid, paymentSettingsGet, paymentSettingsSave }

export default AdminOpsApiController