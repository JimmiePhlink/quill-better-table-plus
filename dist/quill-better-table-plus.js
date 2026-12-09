(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("quill"));
	else if(typeof define === 'function' && define.amd)
		define(["quill"], factory);
	else if(typeof exports === 'object')
		exports["quillBetterTablePlus"] = factory(require("quill"));
	else
		root["quillBetterTablePlus"] = factory(root["Quill"]);
})(window, function(__WEBPACK_EXTERNAL_MODULE__0__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	function hotDisposeChunk(chunkId) {
/******/ 		delete installedChunks[chunkId];
/******/ 	}
/******/ 	var parentHotUpdateCallback = window["webpackHotUpdatequillBetterTablePlus"];
/******/ 	window["webpackHotUpdatequillBetterTablePlus"] = // eslint-disable-next-line no-unused-vars
/******/ 	function webpackHotUpdateCallback(chunkId, moreModules) {
/******/ 		hotAddUpdateChunk(chunkId, moreModules);
/******/ 		if (parentHotUpdateCallback) parentHotUpdateCallback(chunkId, moreModules);
/******/ 	} ;
/******/
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	function hotDownloadUpdateChunk(chunkId) {
/******/ 		var script = document.createElement("script");
/******/ 		script.charset = "utf-8";
/******/ 		script.src = __webpack_require__.p + "" + chunkId + "." + hotCurrentHash + ".hot-update.js";
/******/ 		if (null) script.crossOrigin = null;
/******/ 		document.head.appendChild(script);
/******/ 	}
/******/
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	function hotDownloadManifest(requestTimeout) {
/******/ 		requestTimeout = requestTimeout || 10000;
/******/ 		return new Promise(function(resolve, reject) {
/******/ 			if (typeof XMLHttpRequest === "undefined") {
/******/ 				return reject(new Error("No browser support"));
/******/ 			}
/******/ 			try {
/******/ 				var request = new XMLHttpRequest();
/******/ 				var requestPath = __webpack_require__.p + "" + hotCurrentHash + ".hot-update.json";
/******/ 				request.open("GET", requestPath, true);
/******/ 				request.timeout = requestTimeout;
/******/ 				request.send(null);
/******/ 			} catch (err) {
/******/ 				return reject(err);
/******/ 			}
/******/ 			request.onreadystatechange = function() {
/******/ 				if (request.readyState !== 4) return;
/******/ 				if (request.status === 0) {
/******/ 					// timeout
/******/ 					reject(
/******/ 						new Error("Manifest request to " + requestPath + " timed out.")
/******/ 					);
/******/ 				} else if (request.status === 404) {
/******/ 					// no update available
/******/ 					resolve();
/******/ 				} else if (request.status !== 200 && request.status !== 304) {
/******/ 					// other failure
/******/ 					reject(new Error("Manifest request to " + requestPath + " failed."));
/******/ 				} else {
/******/ 					// success
/******/ 					try {
/******/ 						var update = JSON.parse(request.responseText);
/******/ 					} catch (e) {
/******/ 						reject(e);
/******/ 						return;
/******/ 					}
/******/ 					resolve(update);
/******/ 				}
/******/ 			};
/******/ 		});
/******/ 	}
/******/
/******/ 	var hotApplyOnUpdate = true;
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	var hotCurrentHash = "f4e04db17de6cc170a83";
/******/ 	var hotRequestTimeout = 10000;
/******/ 	var hotCurrentModuleData = {};
/******/ 	var hotCurrentChildModule;
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	var hotCurrentParents = [];
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	var hotCurrentParentsTemp = [];
/******/
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	function hotCreateRequire(moduleId) {
/******/ 		var me = installedModules[moduleId];
/******/ 		if (!me) return __webpack_require__;
/******/ 		var fn = function(request) {
/******/ 			if (me.hot.active) {
/******/ 				if (installedModules[request]) {
/******/ 					if (installedModules[request].parents.indexOf(moduleId) === -1) {
/******/ 						installedModules[request].parents.push(moduleId);
/******/ 					}
/******/ 				} else {
/******/ 					hotCurrentParents = [moduleId];
/******/ 					hotCurrentChildModule = request;
/******/ 				}
/******/ 				if (me.children.indexOf(request) === -1) {
/******/ 					me.children.push(request);
/******/ 				}
/******/ 			} else {
/******/ 				console.warn(
/******/ 					"[HMR] unexpected require(" +
/******/ 						request +
/******/ 						") from disposed module " +
/******/ 						moduleId
/******/ 				);
/******/ 				hotCurrentParents = [];
/******/ 			}
/******/ 			return __webpack_require__(request);
/******/ 		};
/******/ 		var ObjectFactory = function ObjectFactory(name) {
/******/ 			return {
/******/ 				configurable: true,
/******/ 				enumerable: true,
/******/ 				get: function() {
/******/ 					return __webpack_require__[name];
/******/ 				},
/******/ 				set: function(value) {
/******/ 					__webpack_require__[name] = value;
/******/ 				}
/******/ 			};
/******/ 		};
/******/ 		for (var name in __webpack_require__) {
/******/ 			if (
/******/ 				Object.prototype.hasOwnProperty.call(__webpack_require__, name) &&
/******/ 				name !== "e" &&
/******/ 				name !== "t"
/******/ 			) {
/******/ 				Object.defineProperty(fn, name, ObjectFactory(name));
/******/ 			}
/******/ 		}
/******/ 		fn.e = function(chunkId) {
/******/ 			if (hotStatus === "ready") hotSetStatus("prepare");
/******/ 			hotChunksLoading++;
/******/ 			return __webpack_require__.e(chunkId).then(finishChunkLoading, function(err) {
/******/ 				finishChunkLoading();
/******/ 				throw err;
/******/ 			});
/******/
/******/ 			function finishChunkLoading() {
/******/ 				hotChunksLoading--;
/******/ 				if (hotStatus === "prepare") {
/******/ 					if (!hotWaitingFilesMap[chunkId]) {
/******/ 						hotEnsureUpdateChunk(chunkId);
/******/ 					}
/******/ 					if (hotChunksLoading === 0 && hotWaitingFiles === 0) {
/******/ 						hotUpdateDownloaded();
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 		fn.t = function(value, mode) {
/******/ 			if (mode & 1) value = fn(value);
/******/ 			return __webpack_require__.t(value, mode & ~1);
/******/ 		};
/******/ 		return fn;
/******/ 	}
/******/
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	function hotCreateModule(moduleId) {
/******/ 		var hot = {
/******/ 			// private stuff
/******/ 			_acceptedDependencies: {},
/******/ 			_declinedDependencies: {},
/******/ 			_selfAccepted: false,
/******/ 			_selfDeclined: false,
/******/ 			_selfInvalidated: false,
/******/ 			_disposeHandlers: [],
/******/ 			_main: hotCurrentChildModule !== moduleId,
/******/
/******/ 			// Module API
/******/ 			active: true,
/******/ 			accept: function(dep, callback) {
/******/ 				if (dep === undefined) hot._selfAccepted = true;
/******/ 				else if (typeof dep === "function") hot._selfAccepted = dep;
/******/ 				else if (typeof dep === "object")
/******/ 					for (var i = 0; i < dep.length; i++)
/******/ 						hot._acceptedDependencies[dep[i]] = callback || function() {};
/******/ 				else hot._acceptedDependencies[dep] = callback || function() {};
/******/ 			},
/******/ 			decline: function(dep) {
/******/ 				if (dep === undefined) hot._selfDeclined = true;
/******/ 				else if (typeof dep === "object")
/******/ 					for (var i = 0; i < dep.length; i++)
/******/ 						hot._declinedDependencies[dep[i]] = true;
/******/ 				else hot._declinedDependencies[dep] = true;
/******/ 			},
/******/ 			dispose: function(callback) {
/******/ 				hot._disposeHandlers.push(callback);
/******/ 			},
/******/ 			addDisposeHandler: function(callback) {
/******/ 				hot._disposeHandlers.push(callback);
/******/ 			},
/******/ 			removeDisposeHandler: function(callback) {
/******/ 				var idx = hot._disposeHandlers.indexOf(callback);
/******/ 				if (idx >= 0) hot._disposeHandlers.splice(idx, 1);
/******/ 			},
/******/ 			invalidate: function() {
/******/ 				this._selfInvalidated = true;
/******/ 				switch (hotStatus) {
/******/ 					case "idle":
/******/ 						hotUpdate = {};
/******/ 						hotUpdate[moduleId] = modules[moduleId];
/******/ 						hotSetStatus("ready");
/******/ 						break;
/******/ 					case "ready":
/******/ 						hotApplyInvalidatedModule(moduleId);
/******/ 						break;
/******/ 					case "prepare":
/******/ 					case "check":
/******/ 					case "dispose":
/******/ 					case "apply":
/******/ 						(hotQueuedInvalidatedModules =
/******/ 							hotQueuedInvalidatedModules || []).push(moduleId);
/******/ 						break;
/******/ 					default:
/******/ 						// ignore requests in error states
/******/ 						break;
/******/ 				}
/******/ 			},
/******/
/******/ 			// Management API
/******/ 			check: hotCheck,
/******/ 			apply: hotApply,
/******/ 			status: function(l) {
/******/ 				if (!l) return hotStatus;
/******/ 				hotStatusHandlers.push(l);
/******/ 			},
/******/ 			addStatusHandler: function(l) {
/******/ 				hotStatusHandlers.push(l);
/******/ 			},
/******/ 			removeStatusHandler: function(l) {
/******/ 				var idx = hotStatusHandlers.indexOf(l);
/******/ 				if (idx >= 0) hotStatusHandlers.splice(idx, 1);
/******/ 			},
/******/
/******/ 			//inherit from previous dispose call
/******/ 			data: hotCurrentModuleData[moduleId]
/******/ 		};
/******/ 		hotCurrentChildModule = undefined;
/******/ 		return hot;
/******/ 	}
/******/
/******/ 	var hotStatusHandlers = [];
/******/ 	var hotStatus = "idle";
/******/
/******/ 	function hotSetStatus(newStatus) {
/******/ 		hotStatus = newStatus;
/******/ 		for (var i = 0; i < hotStatusHandlers.length; i++)
/******/ 			hotStatusHandlers[i].call(null, newStatus);
/******/ 	}
/******/
/******/ 	// while downloading
/******/ 	var hotWaitingFiles = 0;
/******/ 	var hotChunksLoading = 0;
/******/ 	var hotWaitingFilesMap = {};
/******/ 	var hotRequestedFilesMap = {};
/******/ 	var hotAvailableFilesMap = {};
/******/ 	var hotDeferred;
/******/
/******/ 	// The update info
/******/ 	var hotUpdate, hotUpdateNewHash, hotQueuedInvalidatedModules;
/******/
/******/ 	function toModuleId(id) {
/******/ 		var isNumber = +id + "" === id;
/******/ 		return isNumber ? +id : id;
/******/ 	}
/******/
/******/ 	function hotCheck(apply) {
/******/ 		if (hotStatus !== "idle") {
/******/ 			throw new Error("check() is only allowed in idle status");
/******/ 		}
/******/ 		hotApplyOnUpdate = apply;
/******/ 		hotSetStatus("check");
/******/ 		return hotDownloadManifest(hotRequestTimeout).then(function(update) {
/******/ 			if (!update) {
/******/ 				hotSetStatus(hotApplyInvalidatedModules() ? "ready" : "idle");
/******/ 				return null;
/******/ 			}
/******/ 			hotRequestedFilesMap = {};
/******/ 			hotWaitingFilesMap = {};
/******/ 			hotAvailableFilesMap = update.c;
/******/ 			hotUpdateNewHash = update.h;
/******/
/******/ 			hotSetStatus("prepare");
/******/ 			var promise = new Promise(function(resolve, reject) {
/******/ 				hotDeferred = {
/******/ 					resolve: resolve,
/******/ 					reject: reject
/******/ 				};
/******/ 			});
/******/ 			hotUpdate = {};
/******/ 			var chunkId = 0;
/******/ 			// eslint-disable-next-line no-lone-blocks
/******/ 			{
/******/ 				hotEnsureUpdateChunk(chunkId);
/******/ 			}
/******/ 			if (
/******/ 				hotStatus === "prepare" &&
/******/ 				hotChunksLoading === 0 &&
/******/ 				hotWaitingFiles === 0
/******/ 			) {
/******/ 				hotUpdateDownloaded();
/******/ 			}
/******/ 			return promise;
/******/ 		});
/******/ 	}
/******/
/******/ 	// eslint-disable-next-line no-unused-vars
/******/ 	function hotAddUpdateChunk(chunkId, moreModules) {
/******/ 		if (!hotAvailableFilesMap[chunkId] || !hotRequestedFilesMap[chunkId])
/******/ 			return;
/******/ 		hotRequestedFilesMap[chunkId] = false;
/******/ 		for (var moduleId in moreModules) {
/******/ 			if (Object.prototype.hasOwnProperty.call(moreModules, moduleId)) {
/******/ 				hotUpdate[moduleId] = moreModules[moduleId];
/******/ 			}
/******/ 		}
/******/ 		if (--hotWaitingFiles === 0 && hotChunksLoading === 0) {
/******/ 			hotUpdateDownloaded();
/******/ 		}
/******/ 	}
/******/
/******/ 	function hotEnsureUpdateChunk(chunkId) {
/******/ 		if (!hotAvailableFilesMap[chunkId]) {
/******/ 			hotWaitingFilesMap[chunkId] = true;
/******/ 		} else {
/******/ 			hotRequestedFilesMap[chunkId] = true;
/******/ 			hotWaitingFiles++;
/******/ 			hotDownloadUpdateChunk(chunkId);
/******/ 		}
/******/ 	}
/******/
/******/ 	function hotUpdateDownloaded() {
/******/ 		hotSetStatus("ready");
/******/ 		var deferred = hotDeferred;
/******/ 		hotDeferred = null;
/******/ 		if (!deferred) return;
/******/ 		if (hotApplyOnUpdate) {
/******/ 			// Wrap deferred object in Promise to mark it as a well-handled Promise to
/******/ 			// avoid triggering uncaught exception warning in Chrome.
/******/ 			// See https://bugs.chromium.org/p/chromium/issues/detail?id=465666
/******/ 			Promise.resolve()
/******/ 				.then(function() {
/******/ 					return hotApply(hotApplyOnUpdate);
/******/ 				})
/******/ 				.then(
/******/ 					function(result) {
/******/ 						deferred.resolve(result);
/******/ 					},
/******/ 					function(err) {
/******/ 						deferred.reject(err);
/******/ 					}
/******/ 				);
/******/ 		} else {
/******/ 			var outdatedModules = [];
/******/ 			for (var id in hotUpdate) {
/******/ 				if (Object.prototype.hasOwnProperty.call(hotUpdate, id)) {
/******/ 					outdatedModules.push(toModuleId(id));
/******/ 				}
/******/ 			}
/******/ 			deferred.resolve(outdatedModules);
/******/ 		}
/******/ 	}
/******/
/******/ 	function hotApply(options) {
/******/ 		if (hotStatus !== "ready")
/******/ 			throw new Error("apply() is only allowed in ready status");
/******/ 		options = options || {};
/******/ 		return hotApplyInternal(options);
/******/ 	}
/******/
/******/ 	function hotApplyInternal(options) {
/******/ 		hotApplyInvalidatedModules();
/******/
/******/ 		var cb;
/******/ 		var i;
/******/ 		var j;
/******/ 		var module;
/******/ 		var moduleId;
/******/
/******/ 		function getAffectedStuff(updateModuleId) {
/******/ 			var outdatedModules = [updateModuleId];
/******/ 			var outdatedDependencies = {};
/******/
/******/ 			var queue = outdatedModules.map(function(id) {
/******/ 				return {
/******/ 					chain: [id],
/******/ 					id: id
/******/ 				};
/******/ 			});
/******/ 			while (queue.length > 0) {
/******/ 				var queueItem = queue.pop();
/******/ 				var moduleId = queueItem.id;
/******/ 				var chain = queueItem.chain;
/******/ 				module = installedModules[moduleId];
/******/ 				if (
/******/ 					!module ||
/******/ 					(module.hot._selfAccepted && !module.hot._selfInvalidated)
/******/ 				)
/******/ 					continue;
/******/ 				if (module.hot._selfDeclined) {
/******/ 					return {
/******/ 						type: "self-declined",
/******/ 						chain: chain,
/******/ 						moduleId: moduleId
/******/ 					};
/******/ 				}
/******/ 				if (module.hot._main) {
/******/ 					return {
/******/ 						type: "unaccepted",
/******/ 						chain: chain,
/******/ 						moduleId: moduleId
/******/ 					};
/******/ 				}
/******/ 				for (var i = 0; i < module.parents.length; i++) {
/******/ 					var parentId = module.parents[i];
/******/ 					var parent = installedModules[parentId];
/******/ 					if (!parent) continue;
/******/ 					if (parent.hot._declinedDependencies[moduleId]) {
/******/ 						return {
/******/ 							type: "declined",
/******/ 							chain: chain.concat([parentId]),
/******/ 							moduleId: moduleId,
/******/ 							parentId: parentId
/******/ 						};
/******/ 					}
/******/ 					if (outdatedModules.indexOf(parentId) !== -1) continue;
/******/ 					if (parent.hot._acceptedDependencies[moduleId]) {
/******/ 						if (!outdatedDependencies[parentId])
/******/ 							outdatedDependencies[parentId] = [];
/******/ 						addAllToSet(outdatedDependencies[parentId], [moduleId]);
/******/ 						continue;
/******/ 					}
/******/ 					delete outdatedDependencies[parentId];
/******/ 					outdatedModules.push(parentId);
/******/ 					queue.push({
/******/ 						chain: chain.concat([parentId]),
/******/ 						id: parentId
/******/ 					});
/******/ 				}
/******/ 			}
/******/
/******/ 			return {
/******/ 				type: "accepted",
/******/ 				moduleId: updateModuleId,
/******/ 				outdatedModules: outdatedModules,
/******/ 				outdatedDependencies: outdatedDependencies
/******/ 			};
/******/ 		}
/******/
/******/ 		function addAllToSet(a, b) {
/******/ 			for (var i = 0; i < b.length; i++) {
/******/ 				var item = b[i];
/******/ 				if (a.indexOf(item) === -1) a.push(item);
/******/ 			}
/******/ 		}
/******/
/******/ 		// at begin all updates modules are outdated
/******/ 		// the "outdated" status can propagate to parents if they don't accept the children
/******/ 		var outdatedDependencies = {};
/******/ 		var outdatedModules = [];
/******/ 		var appliedUpdate = {};
/******/
/******/ 		var warnUnexpectedRequire = function warnUnexpectedRequire() {
/******/ 			console.warn(
/******/ 				"[HMR] unexpected require(" + result.moduleId + ") to disposed module"
/******/ 			);
/******/ 		};
/******/
/******/ 		for (var id in hotUpdate) {
/******/ 			if (Object.prototype.hasOwnProperty.call(hotUpdate, id)) {
/******/ 				moduleId = toModuleId(id);
/******/ 				/** @type {TODO} */
/******/ 				var result;
/******/ 				if (hotUpdate[id]) {
/******/ 					result = getAffectedStuff(moduleId);
/******/ 				} else {
/******/ 					result = {
/******/ 						type: "disposed",
/******/ 						moduleId: id
/******/ 					};
/******/ 				}
/******/ 				/** @type {Error|false} */
/******/ 				var abortError = false;
/******/ 				var doApply = false;
/******/ 				var doDispose = false;
/******/ 				var chainInfo = "";
/******/ 				if (result.chain) {
/******/ 					chainInfo = "\nUpdate propagation: " + result.chain.join(" -> ");
/******/ 				}
/******/ 				switch (result.type) {
/******/ 					case "self-declined":
/******/ 						if (options.onDeclined) options.onDeclined(result);
/******/ 						if (!options.ignoreDeclined)
/******/ 							abortError = new Error(
/******/ 								"Aborted because of self decline: " +
/******/ 									result.moduleId +
/******/ 									chainInfo
/******/ 							);
/******/ 						break;
/******/ 					case "declined":
/******/ 						if (options.onDeclined) options.onDeclined(result);
/******/ 						if (!options.ignoreDeclined)
/******/ 							abortError = new Error(
/******/ 								"Aborted because of declined dependency: " +
/******/ 									result.moduleId +
/******/ 									" in " +
/******/ 									result.parentId +
/******/ 									chainInfo
/******/ 							);
/******/ 						break;
/******/ 					case "unaccepted":
/******/ 						if (options.onUnaccepted) options.onUnaccepted(result);
/******/ 						if (!options.ignoreUnaccepted)
/******/ 							abortError = new Error(
/******/ 								"Aborted because " + moduleId + " is not accepted" + chainInfo
/******/ 							);
/******/ 						break;
/******/ 					case "accepted":
/******/ 						if (options.onAccepted) options.onAccepted(result);
/******/ 						doApply = true;
/******/ 						break;
/******/ 					case "disposed":
/******/ 						if (options.onDisposed) options.onDisposed(result);
/******/ 						doDispose = true;
/******/ 						break;
/******/ 					default:
/******/ 						throw new Error("Unexception type " + result.type);
/******/ 				}
/******/ 				if (abortError) {
/******/ 					hotSetStatus("abort");
/******/ 					return Promise.reject(abortError);
/******/ 				}
/******/ 				if (doApply) {
/******/ 					appliedUpdate[moduleId] = hotUpdate[moduleId];
/******/ 					addAllToSet(outdatedModules, result.outdatedModules);
/******/ 					for (moduleId in result.outdatedDependencies) {
/******/ 						if (
/******/ 							Object.prototype.hasOwnProperty.call(
/******/ 								result.outdatedDependencies,
/******/ 								moduleId
/******/ 							)
/******/ 						) {
/******/ 							if (!outdatedDependencies[moduleId])
/******/ 								outdatedDependencies[moduleId] = [];
/******/ 							addAllToSet(
/******/ 								outdatedDependencies[moduleId],
/******/ 								result.outdatedDependencies[moduleId]
/******/ 							);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 				if (doDispose) {
/******/ 					addAllToSet(outdatedModules, [result.moduleId]);
/******/ 					appliedUpdate[moduleId] = warnUnexpectedRequire;
/******/ 				}
/******/ 			}
/******/ 		}
/******/
/******/ 		// Store self accepted outdated modules to require them later by the module system
/******/ 		var outdatedSelfAcceptedModules = [];
/******/ 		for (i = 0; i < outdatedModules.length; i++) {
/******/ 			moduleId = outdatedModules[i];
/******/ 			if (
/******/ 				installedModules[moduleId] &&
/******/ 				installedModules[moduleId].hot._selfAccepted &&
/******/ 				// removed self-accepted modules should not be required
/******/ 				appliedUpdate[moduleId] !== warnUnexpectedRequire &&
/******/ 				// when called invalidate self-accepting is not possible
/******/ 				!installedModules[moduleId].hot._selfInvalidated
/******/ 			) {
/******/ 				outdatedSelfAcceptedModules.push({
/******/ 					module: moduleId,
/******/ 					parents: installedModules[moduleId].parents.slice(),
/******/ 					errorHandler: installedModules[moduleId].hot._selfAccepted
/******/ 				});
/******/ 			}
/******/ 		}
/******/
/******/ 		// Now in "dispose" phase
/******/ 		hotSetStatus("dispose");
/******/ 		Object.keys(hotAvailableFilesMap).forEach(function(chunkId) {
/******/ 			if (hotAvailableFilesMap[chunkId] === false) {
/******/ 				hotDisposeChunk(chunkId);
/******/ 			}
/******/ 		});
/******/
/******/ 		var idx;
/******/ 		var queue = outdatedModules.slice();
/******/ 		while (queue.length > 0) {
/******/ 			moduleId = queue.pop();
/******/ 			module = installedModules[moduleId];
/******/ 			if (!module) continue;
/******/
/******/ 			var data = {};
/******/
/******/ 			// Call dispose handlers
/******/ 			var disposeHandlers = module.hot._disposeHandlers;
/******/ 			for (j = 0; j < disposeHandlers.length; j++) {
/******/ 				cb = disposeHandlers[j];
/******/ 				cb(data);
/******/ 			}
/******/ 			hotCurrentModuleData[moduleId] = data;
/******/
/******/ 			// disable module (this disables requires from this module)
/******/ 			module.hot.active = false;
/******/
/******/ 			// remove module from cache
/******/ 			delete installedModules[moduleId];
/******/
/******/ 			// when disposing there is no need to call dispose handler
/******/ 			delete outdatedDependencies[moduleId];
/******/
/******/ 			// remove "parents" references from all children
/******/ 			for (j = 0; j < module.children.length; j++) {
/******/ 				var child = installedModules[module.children[j]];
/******/ 				if (!child) continue;
/******/ 				idx = child.parents.indexOf(moduleId);
/******/ 				if (idx >= 0) {
/******/ 					child.parents.splice(idx, 1);
/******/ 				}
/******/ 			}
/******/ 		}
/******/
/******/ 		// remove outdated dependency from module children
/******/ 		var dependency;
/******/ 		var moduleOutdatedDependencies;
/******/ 		for (moduleId in outdatedDependencies) {
/******/ 			if (
/******/ 				Object.prototype.hasOwnProperty.call(outdatedDependencies, moduleId)
/******/ 			) {
/******/ 				module = installedModules[moduleId];
/******/ 				if (module) {
/******/ 					moduleOutdatedDependencies = outdatedDependencies[moduleId];
/******/ 					for (j = 0; j < moduleOutdatedDependencies.length; j++) {
/******/ 						dependency = moduleOutdatedDependencies[j];
/******/ 						idx = module.children.indexOf(dependency);
/******/ 						if (idx >= 0) module.children.splice(idx, 1);
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		}
/******/
/******/ 		// Now in "apply" phase
/******/ 		hotSetStatus("apply");
/******/
/******/ 		if (hotUpdateNewHash !== undefined) {
/******/ 			hotCurrentHash = hotUpdateNewHash;
/******/ 			hotUpdateNewHash = undefined;
/******/ 		}
/******/ 		hotUpdate = undefined;
/******/
/******/ 		// insert new code
/******/ 		for (moduleId in appliedUpdate) {
/******/ 			if (Object.prototype.hasOwnProperty.call(appliedUpdate, moduleId)) {
/******/ 				modules[moduleId] = appliedUpdate[moduleId];
/******/ 			}
/******/ 		}
/******/
/******/ 		// call accept handlers
/******/ 		var error = null;
/******/ 		for (moduleId in outdatedDependencies) {
/******/ 			if (
/******/ 				Object.prototype.hasOwnProperty.call(outdatedDependencies, moduleId)
/******/ 			) {
/******/ 				module = installedModules[moduleId];
/******/ 				if (module) {
/******/ 					moduleOutdatedDependencies = outdatedDependencies[moduleId];
/******/ 					var callbacks = [];
/******/ 					for (i = 0; i < moduleOutdatedDependencies.length; i++) {
/******/ 						dependency = moduleOutdatedDependencies[i];
/******/ 						cb = module.hot._acceptedDependencies[dependency];
/******/ 						if (cb) {
/******/ 							if (callbacks.indexOf(cb) !== -1) continue;
/******/ 							callbacks.push(cb);
/******/ 						}
/******/ 					}
/******/ 					for (i = 0; i < callbacks.length; i++) {
/******/ 						cb = callbacks[i];
/******/ 						try {
/******/ 							cb(moduleOutdatedDependencies);
/******/ 						} catch (err) {
/******/ 							if (options.onErrored) {
/******/ 								options.onErrored({
/******/ 									type: "accept-errored",
/******/ 									moduleId: moduleId,
/******/ 									dependencyId: moduleOutdatedDependencies[i],
/******/ 									error: err
/******/ 								});
/******/ 							}
/******/ 							if (!options.ignoreErrored) {
/******/ 								if (!error) error = err;
/******/ 							}
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		}
/******/
/******/ 		// Load self accepted modules
/******/ 		for (i = 0; i < outdatedSelfAcceptedModules.length; i++) {
/******/ 			var item = outdatedSelfAcceptedModules[i];
/******/ 			moduleId = item.module;
/******/ 			hotCurrentParents = item.parents;
/******/ 			hotCurrentChildModule = moduleId;
/******/ 			try {
/******/ 				__webpack_require__(moduleId);
/******/ 			} catch (err) {
/******/ 				if (typeof item.errorHandler === "function") {
/******/ 					try {
/******/ 						item.errorHandler(err);
/******/ 					} catch (err2) {
/******/ 						if (options.onErrored) {
/******/ 							options.onErrored({
/******/ 								type: "self-accept-error-handler-errored",
/******/ 								moduleId: moduleId,
/******/ 								error: err2,
/******/ 								originalError: err
/******/ 							});
/******/ 						}
/******/ 						if (!options.ignoreErrored) {
/******/ 							if (!error) error = err2;
/******/ 						}
/******/ 						if (!error) error = err;
/******/ 					}
/******/ 				} else {
/******/ 					if (options.onErrored) {
/******/ 						options.onErrored({
/******/ 							type: "self-accept-errored",
/******/ 							moduleId: moduleId,
/******/ 							error: err
/******/ 						});
/******/ 					}
/******/ 					if (!options.ignoreErrored) {
/******/ 						if (!error) error = err;
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		}
/******/
/******/ 		// handle errors in accept handlers and self accepted module load
/******/ 		if (error) {
/******/ 			hotSetStatus("fail");
/******/ 			return Promise.reject(error);
/******/ 		}
/******/
/******/ 		if (hotQueuedInvalidatedModules) {
/******/ 			return hotApplyInternal(options).then(function(list) {
/******/ 				outdatedModules.forEach(function(moduleId) {
/******/ 					if (list.indexOf(moduleId) < 0) list.push(moduleId);
/******/ 				});
/******/ 				return list;
/******/ 			});
/******/ 		}
/******/
/******/ 		hotSetStatus("idle");
/******/ 		return new Promise(function(resolve) {
/******/ 			resolve(outdatedModules);
/******/ 		});
/******/ 	}
/******/
/******/ 	function hotApplyInvalidatedModules() {
/******/ 		if (hotQueuedInvalidatedModules) {
/******/ 			if (!hotUpdate) hotUpdate = {};
/******/ 			hotQueuedInvalidatedModules.forEach(hotApplyInvalidatedModule);
/******/ 			hotQueuedInvalidatedModules = undefined;
/******/ 			return true;
/******/ 		}
/******/ 	}
/******/
/******/ 	function hotApplyInvalidatedModule(moduleId) {
/******/ 		if (!Object.prototype.hasOwnProperty.call(hotUpdate, moduleId))
/******/ 			hotUpdate[moduleId] = modules[moduleId];
/******/ 	}
/******/
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {},
/******/ 			hot: hotCreateModule(moduleId),
/******/ 			parents: (hotCurrentParentsTemp = hotCurrentParents, hotCurrentParents = [], hotCurrentParentsTemp),
/******/ 			children: []
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, hotCreateRequire(moduleId));
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// __webpack_hash__
/******/ 	__webpack_require__.h = function() { return hotCurrentHash; };
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return hotCreateRequire(10)(__webpack_require__.s = 10);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__0__;

/***/ }),
/* 1 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M73.142857 336.64h526.628572v43.885714H73.142857zM73.142857 643.657143h526.628572v43.885714H73.142857zM336.457143 117.028571h43.885714v789.942858h-43.885714zM204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.771429 87.771429 0 0 0 87.771429 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM819.2 73.142857h-219.428571v877.714286h219.428571a131.657143 131.657143 0 0 0 131.657143-131.657143V204.8A131.84 131.84 0 0 0 819.2 73.142857z m44.068571 460.982857h-65.828571v65.828572H753.371429v-65.828572h-65.828572V490.057143h65.828572v-65.828572h44.068571v65.828572h65.828571z\"/></svg>";

/***/ }),
/* 2 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M380.342857 336.457143h526.811429v43.885714H380.342857z m0 307.2h526.811429v43.885714H380.342857zM643.657143 117.028571h43.885714v789.942858h-43.885714zM204.8 73.142857h614.582857A131.474286 131.474286 0 0 1 950.857143 204.8v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.657143 131.657143 0 0 1 204.8 73.142857z m0 43.885714a87.588571 87.588571 0 0 0-87.588571 87.771429v614.4a87.588571 87.588571 0 0 0 87.588571 87.771429h614.582857a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM204.8 73.142857A131.657143 131.657143 0 0 0 73.142857 204.8v614.4a131.657143 131.657143 0 0 0 131.657143 131.657143h219.428571V73.142857z m131.84 460.8h-65.828571v65.828572h-43.885715v-65.828572h-65.828571v-43.885714h65.828571v-65.828572h43.885715v65.828572h65.828571z\"/></svg>";

/***/ }),
/* 3 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M73.142857 599.771429h877.714286v43.885714H73.142857zM336.457143 380.342857h43.885714v526.628572h-43.885714z m307.2 0h43.885714v526.628572h-43.885714zM204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.657143 131.657143 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.588571 87.588571 0 0 0 87.771429 87.771429h614.4a87.588571 87.588571 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM819.2 73.142857H204.8A131.657143 131.657143 0 0 0 73.142857 204.8v219.428571h877.714286v-219.428571A131.657143 131.657143 0 0 0 819.2 73.142857z m-219.428571 197.485714h-65.828572v65.828572h-43.885714v-65.828572h-65.828572v-43.885714h65.828572V160.914286h43.885714v65.828571h65.828572z\"/></svg>";

/***/ }),
/* 4 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M204.8 73.142857h614.4a131.657143 131.657143 0 0 1 131.657143 131.657143v614.4a131.657143 131.657143 0 0 1-131.657143 131.657143H204.8A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.8 73.142857z m0 43.885714a87.771429 87.771429 0 0 0-87.771429 87.771429v614.4a87.771429 87.771429 0 0 0 87.771429 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM73.142857 336.457143h877.714286v44.068571H73.142857zM336.64 117.028571h43.885714v526.628572h-43.885714z m307.017143 0h44.068571v526.628572H643.657143zM73.142857 599.771429v219.428571a131.657143 131.657143 0 0 0 131.657143 131.657143h614.4a131.657143 131.657143 0 0 0 131.657143-131.657143v-219.428571z m526.628572 197.485714h-65.645715v65.828571H490.057143v-65.828571h-65.828572v-43.885714h65.828572v-65.828572h44.068571v65.828572h65.645715z\"/></svg>";

/***/ }),
/* 5 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M925.99596 99.038384c-25.470707-25.6-60.121212-39.822222-96.323233-39.822222H194.19798c-36.072727 0-70.723232 14.351515-96.323233 39.822222-25.6 25.6-39.822222 60.121212-39.822222 96.323232v635.474748c0 36.072727 14.351515 70.723232 39.822222 96.323232C123.474747 952.759596 158.125253 967.111111 194.19798 967.111111h635.474747c36.072727 0 70.723232-14.351515 96.323233-39.951515 25.6-25.6 39.951515-60.121212 39.951515-96.323232V195.361616c0-36.072727-14.351515-70.723232-39.951515-96.323232z m-277.850505 5.559596v226.909091H375.725253V104.59798h272.420202zM103.434343 195.361616c0-24.048485 9.567677-47.191919 26.634344-64.129293 17.066667-17.066667 40.080808-26.634343 64.129293-26.634343h136.145454v226.909091H103.434343V195.361616z m90.763637 726.367677c-24.048485 0-47.191919-9.567677-64.129293-26.634344-17.066667-17.066667-26.634343-40.080808-26.634344-64.129292V649.309091h226.909091v272.420202H194.19798z m181.527273 0V649.309091h272.290909v272.420202H375.725253z m544.711111-90.892929c0 24.048485-9.567677 47.191919-26.634344 64.129293-17.066667 17.066667-40.080808 26.634343-64.129293 26.634343H693.527273V649.309091h226.909091v181.527273zM693.527273 331.507071V104.59798h136.145454c24.048485 0 47.191919 9.567677 64.129293 26.634343 17.066667 17.066667 26.634343 40.080808 26.634344 64.129293v136.145455H693.527273z\"/></svg>";

/***/ }),
/* 6 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M336.457143 73.142857h43.885714v877.714286h-43.885714z m307.382857 0h43.702857v877.714286h-43.702857z m-438.857143 0h614.4A131.657143 131.657143 0 0 1 950.857143 204.8v614.4a131.474286 131.474286 0 0 1-131.474286 131.657143h-614.4A131.657143 131.657143 0 0 1 73.142857 819.2V204.8A131.84 131.84 0 0 1 204.982857 73.142857z m0 43.885714a87.588571 87.588571 0 0 0-87.771428 87.771429v614.4a87.588571 87.588571 0 0 0 87.771428 87.771429h614.4a87.771429 87.771429 0 0 0 87.771429-87.771429V204.8a87.771429 87.771429 0 0 0-87.771429-87.771429zM73.142857 336.457143h877.714286v307.2H73.142857z m292.571429 43.885714v219.428572h292.571428v-219.428572z\"/></svg>";

/***/ }),
/* 7 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M925.996 99.038c-25.47-25.6-60.121-39.822-96.323-39.822H194.198c-75.12 0.13-136.016 61.026-136.145 136.146v635.345c0 36.073 14.351 70.723 39.822 96.323 25.6 25.73 60.25 40.081 96.323 40.081h635.475c36.072 0 70.723-14.351 96.323-39.951 25.6-25.6 39.951-60.122 39.951-96.324V195.362c0-36.073-14.351-70.724-39.951-96.324z m-365.77 494.287L512 545.228l-48.226 48.097-32.194-31.935 48.355-48.226-48.226-48.097 32.194-32.194L512 480.97l48.097-48.097 32.194 32.194-48.097 48.097 48.226 48.226-32.194 31.935zM103.434 195.362c0-24.049 9.568-47.192 26.635-64.13 17.066-17.066 40.08-26.634 64.129-26.634h136.145v226.91H103.434V195.361z m0 181.656h226.91V649.31h-226.91V377.02z m90.764 544.84c-24.049 0-47.192-9.567-64.13-26.634-17.066-17.066-26.634-40.08-26.634-64.258V694.69h226.91v227.168H194.197z m726.238-90.763c0 24.048-9.438 47.192-26.505 64.259-17.066 17.066-40.21 26.634-64.258 26.505H693.527V694.69h226.91v136.404z m0-181.786H693.527V377.02h226.91v272.29zM693.527 331.507V104.598h136.146c24.048 0 47.192 9.438 64.258 26.505 17.067 17.067 26.635 40.21 26.505 64.259v136.145H693.527z\"/></svg>";

/***/ }),
/* 8 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M925.99596 99.038384c-25.470707-25.6-60.121212-39.822222-96.323233-39.822222H194.19798c-36.072727 0-70.723232 14.351515-96.323233 39.822222-25.6 25.6-39.822222 60.121212-39.822222 96.323232v635.474748c0 36.072727 14.351515 70.723232 39.822222 96.323232C123.474747 952.759596 158.125253 967.111111 194.19798 967.111111h635.474747c36.072727 0 70.723232-14.351515 96.323233-39.951515 25.6-25.6 39.951515-60.121212 39.951515-96.323232V195.361616c0-36.072727-14.351515-70.723232-39.951515-96.323232z m-550.270707 5.559596h272.290909v227.167677H375.725253V104.59798z m56.242424 360.468687l31.935353-32.19394 48.09697 48.226263 48.09697-48.226263 32.193939 32.19394-48.09697 48.096969 48.226263 48.226263-32.193939 31.935354-48.226263-48.09697-48.226263 48.09697-31.935353-31.935354 48.226262-48.226263-48.096969-48.096969zM103.434343 195.361616c0-24.048485 9.567677-47.191919 26.634344-64.129293 17.066667-17.066667 40.080808-26.634343 64.129293-26.634343h136.145454v227.167677H103.434343V195.361616z m817.002021 635.733333c0 24.048485-9.567677 47.191919-26.634344 64.258586-17.066667 17.066667-40.080808 26.634343-64.129293 26.634344H194.19798c-24.048485 0-47.191919-9.567677-64.258586-26.634344C112.872727 878.157576 103.434343 855.014141 103.434343 830.836364V694.690909h226.909091v226.909091h45.381819V694.690909h272.290909v226.909091h45.381818V694.690909h226.909091v136.40404z m0-499.329292H693.527273V104.59798h136.145454c24.048485 0 47.191919 9.567677 64.129293 26.634343 17.066667 17.066667 26.634343 40.080808 26.634344 64.129293v136.404041z\"/></svg>";

/***/ }),
/* 9 */
/***/ (function(module, exports) {

module.exports = "<?xml version=\"1.0\" standalone=\"no\"?><!doctype html><svg class=icon width=20px height=20.00px viewBox=\"0 0 1024 1024\" version=1.1 xmlns=http://www.w3.org/2000/svg><path fill=#595959 d=\"M764.42168889 830.5152c0 30.23530667-24.61013333 54.84430222-54.84316444 54.84430222H314.42147555c-30.23416889 0-54.84316445-24.61013333-54.84316444-54.84430222V248.32796445h504.84337778v582.18723555zM369.26577778 149.89084445c0-6.32832 4.92202667-11.25034667 11.25034667-11.25034667H644.18702222c6.32832 0 11.25034667 4.92202667 11.25034667 11.25034667v33.04675555H369.26577778V149.89084445z m559.68768 33.04675555H720.82773333V149.89084445c0-42.1888-34.45191111-76.64071111-76.64071111-76.64071112H380.51612445c-42.1888 0-76.64071111 34.45191111-76.64071112 76.64071112v33.04675555h-208.82773333c-18.28181333 0-33.04789333 14.76608-33.04789333 33.04675555s14.76608 33.04675555 33.04675555 33.04675556h98.43825778v581.48408889c0 66.79779555 54.14001778 120.93781333 120.93667555 120.93781333h395.1570489c66.79665778 0 120.93667555-54.14001778 120.93667555-120.93781333V248.32796445h98.43825778c18.28067555 0 33.04675555-14.76494222 33.04675555-33.04675556s-14.76608-32.34360889-33.04675555-32.34360889zM512 786.21923555c18.28181333 0 33.04675555-14.76608 33.04675555-33.04789333v-351.56195555c0-18.28181333-14.76494222-33.04675555-33.04675555-33.04675556s-33.04675555 14.76494222-33.04675555 33.04675556v351.56195555c0 18.28181333 14.76494222 33.04789333 33.04675555 33.04789333m-153.98456889 0c18.28181333 0 33.04675555-14.76608 33.04675556-33.04789333v-351.56195555c0-18.28181333-14.76494222-33.04675555-33.04675556-33.04675556s-33.04675555 14.76494222-33.04675556 33.04675556v351.56195555c0.70314667 18.28181333 15.46922667 33.04789333 33.04675556 33.04789333m307.96913778 0c18.28067555 0 33.04675555-14.76608 33.04675556-33.04789333v-351.56195555c0-18.28181333-14.76608-33.04675555-33.04675556-33.04675556s-33.04675555 14.76494222-33.04675556 33.04675556v351.56195555c0 18.28181333 14.76494222 33.04789333 33.04675556 33.04789333\"/></svg>";

/***/ }),
/* 10 */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(11);


/***/ }),
/* 11 */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXTERNAL MODULE: external {"commonjs":"quill","commonjs2":"quill","amd":"quill","root":"Quill"}
var external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_ = __webpack_require__(0);
var external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default = /*#__PURE__*/__webpack_require__.n(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_);

// CONCATENATED MODULE: ./src/utils/index.js
function css(domNode, rules) {
  if (typeof rules === 'object') {
    for (let prop in rules) {
      domNode.style[prop] = rules[prop];
    }
  }
}

/**
 * getRelativeRect
 * @param  {Object} targetRect     rect data for target element
 * @param  {Element} container     container element
 * @param  {Object} [containerRect] precomputed container.getBoundingClientRect(),
 *                                  pass it when measuring many elements to avoid
 *                                  re-reading the container rect each time
 * @return {Object}                an object with rect data
 */
function getRelativeRect(targetRect, container, containerRect) {
  containerRect = containerRect || container.getBoundingClientRect();
  const scrollLeft = container.scrollLeft;
  const scrollTop = container.scrollTop;
  return {
    x: targetRect.x - containerRect.x - scrollLeft,
    y: targetRect.y - containerRect.y - scrollTop,
    x1: targetRect.x - containerRect.x - scrollLeft + targetRect.width,
    y1: targetRect.y - containerRect.y - scrollTop + targetRect.height,
    width: targetRect.width,
    height: targetRect.height
  };
}

/**
 * measureRelativeRects
 *  Read the rects of many elements in one pass (no DOM writes in between),
 *  reading the container rect only once.
 * @param  {Array} items         items to measure
 * @param  {Element} container   container element
 * @param  {Function} getNode    maps an item to its DOM element
 * @return {Map}                 item -> relative rect
 */
function measureRelativeRects(items, container, getNode = item => item.domNode) {
  const containerRect = container.getBoundingClientRect();
  const rects = new Map();
  items.forEach(item => {
    rects.set(item, getRelativeRect(getNode(item).getBoundingClientRect(), container, containerRect));
  });
  return rects;
}

/**
 * _omit
 * @param  {Object} obj         target Object
 * @param  {Array} uselessKeys  keys of removed properties
 * @return {Object}             new Object without useless properties
 */
function _omit(obj, uselessKeys) {
  return obj && Object.keys(obj).reduce((acc, key) => {
    return uselessKeys.includes(key) ? acc : Object.assign({}, acc, {
      [key]: obj[key]
    });
  }, {});
}

/**
 * getEventComposedPath
 *  compatibility fixed for Event.path/Event.composedPath
 *  Event.path is only for chrome/opera
 *  Event.composedPath is for Safari, FF
 *  Neither for Micro Edge
 * @param {Event} evt
 * @return {Array} an array of event.path
 */
function getEventComposedPath(evt) {
  let path;
  // chrome, opera, safari, firefox
  path = evt.path || evt.composedPath && evt.composedPath();

  // other: edge
  if (path === undefined && evt.target) {
    path = [];
    let target = evt.target;
    path.push(target);
    while (target && target.parentNode) {
      target = target.parentNode;
      path.push(target);
    }
  }
  return path;
}
function convertToHex(rgb) {
  const reg = /^#([0-9a-fA-f]{3}|[0-9a-fA-f]{6})$/;
  // if rgb
  if (/^(rgb|RGB)/.test(rgb)) {
    const color = rgb.toString().match(/\d+/g);
    let hex = "#";
    for (let i = 0; i < 3; i++) {
      hex += ("0" + Number(color[i]).toString(16)).slice(-2);
    }
    return hex;
  } else if (reg.test(rgb)) {
    const aNum = rgb.replace(/#/, "").split("");
    if (aNum.length === 6) {
      return rgb;
    } else if (aNum.length === 3) {
      let numHex = "#";
      for (let index = 0; index < aNum.length; index += 1) {
        numHex += aNum[index] + aNum[index];
      }
      return numHex;
    }
  }
  return rgb;
}
// CONCATENATED MODULE: ./src/utils/viewport.js
/**
 * Clip absolutely positioned overlay nodes (column tool, selection lines) to
 * the visible area of a scrollable editor root, so that they do not float
 * over the toolbar or below the editor once the table scrolls out of view.
 *
 * While the editor is scrolled to the very top nothing is clipped at the top
 * edge: the column tool sits just above the table and may poke into the
 * editor's padding, as it always has.
 *
 * @param {Element[]} nodes      overlay nodes; null or hidden nodes are skipped
 * @param {Element}   container  the scrolling editor root (quill.root)
 */
function clipToScrollArea(nodes, container) {
  const rect = container.getBoundingClientRect();
  const top = container.scrollTop > 0 ? rect.top + container.clientTop : -Infinity;
  const bottom = rect.top + container.clientTop + container.clientHeight;

  // Read every rect before writing any style, so the writes don't force a
  // layout per node.
  const rects = nodes.map(node => node && node.getBoundingClientRect());
  nodes.forEach((node, i) => {
    if (!node) return;
    const nodeRect = rects[i];
    if (nodeRect.width === 0 && nodeRect.height === 0) return;
    const clipTop = Math.max(0, top - nodeRect.top);
    const clipBottom = Math.max(0, nodeRect.bottom - bottom);
    if (clipTop + clipBottom >= nodeRect.height) {
      node.style.visibility = 'hidden';
      node.style.clipPath = '';
    } else {
      node.style.visibility = '';
      node.style.clipPath = clipTop || clipBottom ? `inset(${clipTop}px 0 ${clipBottom}px 0)` : '';
    }
  });
}
// CONCATENATED MODULE: ./src/formats/header.js


const Block = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import("blots/block");
class header_Header extends Block {
  static create(value) {
    if (typeof value === 'string') {
      value = {
        value
      };
    }
    const node = super.create(value.value);
    CELL_IDENTITY_KEYS.forEach(key => {
      if (value[key]) node.setAttribute(`data-${key}`, value[key]);
    });
    CELL_ATTRIBUTES.forEach(key => {
      if (value[key]) node.setAttribute(`data-${key}`, value[key]);
    });
    return node;
  }
  static formats(domNode) {
    const formats = {};
    formats.value = this.tagName.indexOf(domNode.tagName) + 1;
    for (let i = 0; i < CELL_LINE_KEYS.length; i += 1) {
      const attribute = CELL_LINE_KEYS[i];
      const value = domNode.getAttribute(`data-${attribute}`);
      if (value !== null) formats[attribute] = value || undefined;
    }
    return formats;
  }
  format(name, value) {
    const {
      row,
      cell,
      rowspan,
      colspan
    } = header_Header.formats(this.domNode);
    if (name === header_Header.blotName) {
      if (value) {
        super.format(name, {
          value,
          row,
          cell,
          rowspan,
          colspan
        });
      } else {
        if (row) {
          this.replaceWith(table_TableCellLine.blotName, {
            row,
            cell,
            rowspan,
            colspan
          });
        } else {
          super.format(name, value);
        }
      }
    } else if (row && name === 'list') {
      // A heading in a cell turned into a list becomes a cell line with that
      // list; Quill's list item would split the table.
      const list = normalizeCellList(value);
      if (list) {
        this.replaceWith(table_TableCellLine.blotName, {
          row,
          cell,
          rowspan,
          colspan,
          list
        });
      }
    } else if (row && BLOCKED_CELL_FORMATS.indexOf(name) > -1) {
      return;
    } else {
      super.format(name, value);
    }
  }
  optimize(context) {
    const {
      row,
      rowspan,
      colspan
    } = header_Header.formats(this.domNode);
    if (row && !(this.parent instanceof TableCell)) {
      this.wrap(TableCell.blotName, {
        row,
        colspan,
        rowspan
      });
    }

    // ShadowBlot optimize
    this.enforceAllowedChildren();
    if (this.uiNode != null && this.uiNode !== this.domNode.firstChild) {
      this.domNode.insertBefore(this.uiNode, this.domNode.firstChild);
    }
    if (this.children.length === 0) {
      if (this.statics.defaultChild != null) {
        const child = this.scroll.create(this.statics.defaultChild.blotName);
        this.appendChild(child);
        // TODO double check if necessary
        // child.optimize(context);
      } else {
        this.remove();
      }
    }
    // Block optimize
    this.cache = {};
  }
}
header_Header.blotName = 'header';
header_Header.tagName = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'];
/* harmony default export */ var header = (header_Header);
// CONCATENATED MODULE: ./src/contants/index.js
const ERROR_LIMIT = 5;
const COL_TOOL_HEIGHT = 12;
const COL_TOOL_CELL_HEIGHT = 12;
const ROW_TOOL_WIDTH = 12;
const CELL_MIN_WIDTH = 50;
const PRIMARY_COLOR = '#35A7ED';

// CONCATENATED MODULE: ./src/formats/table.js




const Break = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import("blots/break");
const table_Block = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import("blots/block");
const Container = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import("blots/container");
const {
  Scope: table_Scope
} = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import("parchment");
const COL_ATTRIBUTES = ["width"];
const COL_DEFAULT = {
  width: 100
};

// Table options are set per editor by the module (see setTableOptions) and
// kept on that editor's scroll blot, so editors on one page can differ.
const TABLE_OPTIONS_KEY = "__qlbtTableOptions";
const TABLE_OPTIONS_DEFAULT = {
  defaultColumnWidth: COL_DEFAULT.width,
  fullWidth: true
};
function normalizeColumnWidth(width) {
  const value = parseFloat(width);
  return isFinite(value) && value > 0 ? value : COL_DEFAULT.width;
}
function setTableOptions(scroll, options = {}) {
  if (!scroll) return;
  scroll[TABLE_OPTIONS_KEY] = {
    defaultColumnWidth: normalizeColumnWidth(options.defaultColumnWidth != null ? options.defaultColumnWidth : TABLE_OPTIONS_DEFAULT.defaultColumnWidth),
    fullWidth: options.fullWidth !== false
  };
}
function getTableOptions(scroll) {
  return scroll && scroll[TABLE_OPTIONS_KEY] || TABLE_OPTIONS_DEFAULT;
}

// The module instance of an editor, kept on its scroll blot like the options.
const TABLE_MODULE_KEY = "__qlbtTableModule";
function setTableModule(scroll, module) {
  if (scroll) scroll[TABLE_MODULE_KEY] = module;
}
function getTableModule(scroll) {
  return scroll && scroll[TABLE_MODULE_KEY] || null;
}
const CELL_IDENTITY_KEYS = ["row", "cell"];
const CELL_ATTRIBUTES = ["rowspan", "colspan"];
// Built once: formats()/format() run per cell line on every delta.
const CELL_LINE_KEYS = CELL_ATTRIBUTES.concat(CELL_IDENTITY_KEYS);
const CELL_LINE_FORMAT_KEYS = CELL_LINE_KEYS.concat(['cell-bg', 'list']);
const CELL_DEFAULT = {
  rowspan: 1,
  colspan: 1
};
// block formats a table cell line can't turn into (see TableCellLine.format)
const BLOCKED_CELL_FORMATS = ["blockquote", "code-block"];

// List types a table cell line can show. A cell line can't become Quill's
// list item (that blot needs its own <ol> container, which splits the table),
// so the cell line keeps the list type itself, in data-list, and the package
// CSS draws the bullet or number. Checklists become bullets.
const CELL_LIST_TYPES = {
  bullet: 'bullet',
  ordered: 'ordered',
  checked: 'bullet',
  unchecked: 'bullet'
};
function normalizeCellList(value) {
  return typeof value === 'string' && CELL_LIST_TYPES[value] || undefined;
}

// The list type of a line in a delta: a cell line carries it in its
// 'table-cell-line' value, a line pasted from elsewhere as a 'list' attribute.
function cellListOf(attributes) {
  if (!attributes) return undefined;
  const cellLine = attributes['table-cell-line'];
  return normalizeCellList(attributes.list) || normalizeCellList(cellLine && typeof cellLine === 'object' ? cellLine.list : undefined);
}

// The cell id as the cell line/header formats() report it (missing or empty
// is undefined), and the row id as TableCell.formats() reports it.
function cellIdOf(blot) {
  return blot.domNode.getAttribute('data-cell') || undefined;
}
function rowIdOf(blot) {
  return blot.domNode.getAttribute('data-row');
}
class table_TableCellLine extends table_Block {
  static create(value) {
    const node = super.create(value);
    CELL_IDENTITY_KEYS.forEach(key => {
      let identityMaker = key === 'row' ? table_rowId : table_cellId;
      node.setAttribute(`data-${key}`, value[key] || identityMaker());
    });
    CELL_ATTRIBUTES.forEach(attrName => {
      node.setAttribute(`data-${attrName}`, value[attrName] || CELL_DEFAULT[attrName]);
    });
    if (value['cell-bg']) {
      node.setAttribute('data-cell-bg', value['cell-bg']);
    }
    const list = normalizeCellList(value.list);
    if (list) node.setAttribute('data-list', list);
    return node;
  }
  static formats(domNode) {
    const formats = {};
    for (let i = 0; i < CELL_LINE_FORMAT_KEYS.length; i += 1) {
      const attribute = CELL_LINE_FORMAT_KEYS[i];
      const value = domNode.getAttribute(`data-${attribute}`);
      if (value !== null) formats[attribute] = value || undefined;
    }
    return formats;
  }
  format(name, value) {
    if (CELL_LINE_KEYS.indexOf(name) > -1) {
      if (value) {
        this.domNode.setAttribute(`data-${name}`, value);
      } else {
        this.domNode.removeAttribute(`data-${name}`);
      }
    } else if (name === 'cell-bg') {
      if (value) {
        this.domNode.setAttribute('data-cell-bg', value);
      } else {
        this.domNode.removeAttribute('data-cell-bg');
      }
    } else if (name === 'list') {
      // Quill's list item would replace the cell line and split the table in
      // two (#13), so the cell line shows the list itself.
      const list = normalizeCellList(value);
      if (list) {
        this.domNode.setAttribute('data-list', list);
      } else {
        this.domNode.removeAttribute('data-list');
      }
    } else if (BLOCKED_CELL_FORMATS.indexOf(name) > -1) {
      // Blockquotes and code blocks are not allowed inside a table cell.
      // Applying one replaced the cell line with a block that the cell
      // can't hold, which split the table in two (#13). Ignore them here.
      return;
    } else if (name === 'header') {
      // Only this package's Header blot keeps the cell identity; Quill's
      // built-in header would split the table the same way as a list.
      if (!value || this.scroll.query('header') !== header) return;
      const {
        row,
        cell,
        rowspan,
        colspan
      } = table_TableCellLine.formats(this.domNode);
      super.format(name, {
        value,
        row,
        cell,
        rowspan,
        colspan
      });
    } else {
      super.format(name, value);
    }
  }
  optimize(context) {
    // cover shadowBlot's wrap call, pass params parentBlot initialize
    // needed
    const rowId = this.domNode.getAttribute('data-row');
    const rowspan = this.domNode.getAttribute('data-rowspan');
    const colspan = this.domNode.getAttribute('data-colspan');
    const cellBg = this.domNode.getAttribute('data-cell-bg');
    if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) {
      this.wrap(this.statics.requiredContainer.blotName, {
        row: rowId,
        colspan,
        rowspan,
        'cell-bg': cellBg
      });
    }
    super.optimize(context);
  }
  tableCell() {
    return this.parent;
  }
}
table_TableCellLine.blotName = "table-cell-line";
table_TableCellLine.className = "qlbt-cell-line";
table_TableCellLine.tagName = "P";
class TableCell extends Container {
  checkMerge() {
    if (super.checkMerge() && this.next.children.head != null) {
      // Read the ids straight from the DOM: building four formats objects
      // per optimize pass adds up on large tables.
      const cell = cellIdOf(this.children.head);
      return cell === cellIdOf(this.children.tail) && cell === cellIdOf(this.next.children.head) && cell === cellIdOf(this.next.children.tail);
    }
    return false;
  }
  static create(value) {
    const node = super.create(value);
    node.setAttribute("data-row", value.row);
    CELL_ATTRIBUTES.forEach(attrName => {
      if (value[attrName]) {
        node.setAttribute(attrName, value[attrName]);
      }
    });
    if (value['cell-bg']) {
      node.setAttribute('data-cell-bg', value['cell-bg']);
      node.style.backgroundColor = value['cell-bg'];
    }
    return node;
  }
  static formats(domNode) {
    const formats = {};
    if (domNode.hasAttribute("data-row")) {
      formats.row = domNode.getAttribute("data-row");
    }
    if (domNode.hasAttribute("data-cell-bg")) {
      formats["cell-bg"] = domNode.getAttribute("data-cell-bg");
    }
    return CELL_ATTRIBUTES.reduce((formats, attribute) => {
      if (domNode.hasAttribute(attribute)) {
        formats[attribute] = domNode.getAttribute(attribute);
      }
      return formats;
    }, formats);
  }
  cellOffset() {
    if (this.parent) {
      return this.parent.children.indexOf(this);
    }
    return -1;
  }
  formats() {
    const formats = {};
    if (this.domNode.hasAttribute("data-row")) {
      formats.row = this.domNode.getAttribute("data-row");
    }
    if (this.domNode.hasAttribute("data-cell-bg")) {
      formats["cell-bg"] = this.domNode.getAttribute("data-cell-bg");
    }
    return CELL_ATTRIBUTES.reduce((formats, attribute) => {
      if (this.domNode.hasAttribute(attribute)) {
        formats[attribute] = this.domNode.getAttribute(attribute);
      }
      return formats;
    }, formats);
  }
  toggleAttribute(name, value) {
    if (value) {
      this.domNode.setAttribute(name, value);
    } else {
      this.domNode.removeAttribute(name);
    }
  }
  formatChildren(name, value) {
    this.children.forEach(child => {
      child.format(name, value);
    });
  }
  format(name, value) {
    if (CELL_ATTRIBUTES.indexOf(name) > -1) {
      this.toggleAttribute(name, value);
      this.formatChildren(name, value);
    } else if (['row'].indexOf(name) > -1) {
      this.toggleAttribute(`data-${name}`, value);
      this.formatChildren(name, value);
    } else if (name === 'cell-bg') {
      this.toggleAttribute('data-cell-bg', value);
      this.formatChildren(name, value);
      if (value) {
        this.domNode.style.backgroundColor = value;
      } else {
        this.domNode.style.backgroundColor = 'initial';
      }
    } else {
      super.format(name, value);
    }
  }
  optimize(context) {
    const rowId = this.domNode.getAttribute("data-row");
    if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) {
      this.wrap(this.statics.requiredContainer.blotName, {
        row: rowId
      });
    }
    super.optimize(context);
  }
  row() {
    return this.parent;
  }
  rowOffset() {
    if (this.row()) {
      return this.row().rowOffset();
    }
    return -1;
  }
  table() {
    return this.row() && this.row().table();
  }
}
TableCell.blotName = "table";
TableCell.tagName = "TD";
class TableRow extends Container {
  checkMerge() {
    if (super.checkMerge() && this.next.children.head != null) {
      const row = rowIdOf(this.children.head);
      return row === rowIdOf(this.children.tail) && row === rowIdOf(this.next.children.head) && row === rowIdOf(this.next.children.tail);
    }
    return false;
  }
  static create(value) {
    const node = super.create(value);
    node.setAttribute("data-row", value.row);
    return node;
  }
  formats() {
    return ["row"].reduce((formats, attrName) => {
      if (this.domNode.hasAttribute(`data-${attrName}`)) {
        formats[attrName] = this.domNode.getAttribute(`data-${attrName}`);
      }
      return formats;
    }, {});
  }
  optimize(context) {
    // optimize function of ShadowBlot
    if (this.statics.requiredContainer && !(this.parent instanceof this.statics.requiredContainer)) {
      this.wrap(this.statics.requiredContainer.blotName);
    }

    // optimize function of ParentBlot
    // note: modified this optimize function because
    // TableRow should not be removed when the length of its children was 0
    this.enforceAllowedChildren();
    if (this.uiNode != null && this.uiNode !== this.domNode.firstChild) {
      this.domNode.insertBefore(this.uiNode, this.domNode.firstChild);
    }

    // optimize function of ContainerBlot
    if (this.children.length > 0 && this.next != null && this.checkMerge()) {
      this.next.moveChildren(this);
      this.next.remove();
    }
  }
  rowOffset() {
    if (this.parent) {
      return this.parent.children.indexOf(this);
    }
    return -1;
  }
  table() {
    return this.parent && this.parent.parent;
  }
}
TableRow.blotName = "table-row";
TableRow.tagName = "TR";
class TableBody extends Container {}
TableBody.blotName = "table-body";
TableBody.tagName = "TBODY";
class TableCol extends table_Block {
  static create(value) {
    let node = super.create(value);
    COL_ATTRIBUTES.forEach(attrName => {
      node.setAttribute(`${attrName}`, value[attrName] || COL_DEFAULT[attrName]);
    });
    return node;
  }
  static formats(domNode) {
    return COL_ATTRIBUTES.reduce((formats, attribute) => {
      if (domNode.hasAttribute(`${attribute}`)) {
        formats[attribute] = domNode.getAttribute(`${attribute}`) || undefined;
      }
      return formats;
    }, {});
  }
  formats(value) {
    const superFormats = super.formats();
    if (value) {
      this.domNode.setAttribute("width", value);
    }
    return superFormats;
  }
  format(name, value) {
    if (COL_ATTRIBUTES.indexOf(name) > -1) {
      this.domNode.setAttribute(`${name}`, value || COL_DEFAULT[name]);
    } else if (name !== TableCol.blotName && this.scroll.query(name, table_Scope.BLOCK_BLOT)) {
      // A selection over a whole table includes the column lines. Turning
      // one into a list, heading or quote would drop the column from the
      // table and leave the block in front of it (#13).
      return;
    } else {
      super.format(name, value);
    }
  }
  html() {
    return this.domNode.outerHTML;
  }
}
TableCol.blotName = "table-col";
TableCol.tagName = "col";
class TableColGroup extends Container {}
TableColGroup.blotName = "table-col-group";
TableColGroup.tagName = "colgroup";
class table_TableContainer extends Container {
  static create() {
    return super.create();
  }
  constructor(scroll, domNode) {
    super(scroll, domNode);
    this.updateTableWidth();
  }

  // Runs whenever the table blot is removed, whatever removed it, so the
  // module can drop table tools that still point at this table.
  detach() {
    const tableModule = getTableModule(this.scroll);
    if (tableModule) tableModule.handleTableDetach(this.domNode);
    super.detach();
  }
  updateTableWidth() {
    // fullWidth: false keeps the column widths in pixels, and the table is as
    // wide as its columns instead of the editor.
    if (!getTableOptions(this.scroll).fullWidth) return this.updateFixedTableWidth();
    // coalesce: many calls in the same tick (constructor, column ops, resize)
    // only need one measurement pass
    if (this._updateTableWidthTimer) return;
    this._updateTableWidthTimer = setTimeout(() => {
      this._updateTableWidthTimer = null;
      // the blot may have been removed (undo, optimize, setContents) before the timer fired
      if (!this.domNode.isConnected) return;
      const colGroup = this.colGroup();
      if (!(colGroup instanceof TableColGroup)) return;
      const tableWidth = this.domNode.clientWidth;
      if (!tableWidth) return;

      // 需要进行 100% 宽度格式化的场景
      //    1. 全部列宽度都是非 % 结尾
      //    2. 不全是 % 结尾
      // Read every column width first, then write them all, so the table is
      // laid out once instead of once per column.
      const cols = [];
      const widths = [];
      colGroup.children.forEach(col => {
        cols.push(col);
        widths.push(col.domNode.clientWidth);
      });
      cols.forEach((col, index) => {
        const colWidthRate = (widths[index] / tableWidth * 100).toFixed(2);
        col.formats(colWidthRate + "%");
      });
    }, 0);
  }

  // Quill's own CSS gives every table `width: 100%`, so a table with pixel
  // columns needs an explicit width. Left to the stylesheet if any column
  // is in % (pasted or saved in full-width mode).
  updateFixedTableWidth() {
    setTimeout(() => this.applyFixedTableWidth(), 0);
  }

  // Synchronous version, for callers (the column resize handles) that
  // measure the table right after changing a column.
  applyFixedTableWidth() {
    const colGroup = this.colGroup();
    if (!(colGroup instanceof TableColGroup) || !this.domNode.isConnected) return;
    let tableWidth = 0;
    let allPixels = colGroup.children.length > 0;
    colGroup.children.forEach(col => {
      const width = col.domNode.getAttribute('width') || '';
      if (/%$/.test(width) || !(parseFloat(width) > 0)) {
        allPixels = false;
      } else {
        tableWidth += parseFloat(width);
      }
    });
    this.domNode.style.width = allPixels ? `${tableWidth}px` : '';
  }
  cells(column) {
    return this.rows().map(row => row.children.at(column));
  }
  colGroup() {
    return this.children.head;
  }
  deleteColumns(compareRect, delIndexes = [], editorWrapper) {
    const [body] = this.descendants(TableBody);
    if (body == null || body.children.head == null) return;
    const tableCells = this.descendants(TableCell);
    const removedCells = [];
    const modifiedCells = [];
    const cellRects = measureRelativeRects(tableCells, editorWrapper);
    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell);
      if (cellRect.x + ERROR_LIMIT > compareRect.x && cellRect.x1 - ERROR_LIMIT < compareRect.x1) {
        removedCells.push(cell);
      } else if (cellRect.x < compareRect.x + ERROR_LIMIT && cellRect.x1 > compareRect.x1 - ERROR_LIMIT) {
        modifiedCells.push(cell);
      }
    });
    if (removedCells.length === tableCells.length) {
      this.tableDestroy();
      return true;
    }

    // remove the matches column tool cell
    delIndexes.forEach(delIndex => {
      this.colGroup().children.at(delIndexes[0]).remove();
    });
    removedCells.forEach(cell => {
      cell.remove();
    });
    modifiedCells.forEach(cell => {
      const cellColspan = parseInt(cell.formats().colspan, 10);
      // const cellWidth = parseInt(cell.formats().width, 10)
      cell.format('colspan', cellColspan - delIndexes.length);
    });
    this.updateTableWidth();
  }
  deleteRow(compareRect, editorWrapper) {
    const [body] = this.descendants(TableBody);
    if (body == null || body.children.head == null) return;
    const tableCells = this.descendants(TableCell);
    const tableRows = this.descendants(TableRow);
    const removedCells = []; // cells to be removed
    const modifiedCells = []; // cells to be modified
    const fallCells = []; // cells to fall into next row

    // Measure every row and cell once, before any DOM mutation. All later
    // decisions use these snapshots, so the loops below never force a reflow.
    const rowRects = measureRelativeRects(tableRows, editorWrapper);
    const cellRects = measureRelativeRects(tableCells, editorWrapper);

    // compute rows to remove
    // bugfix: #21 There will be a empty tr left if delete the last row of a table
    const removedRows = tableRows.filter(row => {
      const rowRect = rowRects.get(row);
      return rowRect.y > compareRect.y - ERROR_LIMIT && rowRect.y1 < compareRect.y1 + ERROR_LIMIT;
    });
    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell);
      if (cellRect.y > compareRect.y - ERROR_LIMIT && cellRect.y1 < compareRect.y1 + ERROR_LIMIT) {
        removedCells.push(cell);
      } else if (cellRect.y < compareRect.y + ERROR_LIMIT && cellRect.y1 > compareRect.y1 - ERROR_LIMIT) {
        modifiedCells.push(cell);
        if (Math.abs(cellRect.y - compareRect.y) < ERROR_LIMIT) {
          fallCells.push(cell);
        }
      }
    });
    if (removedCells.length === tableCells.length) {
      this.tableDestroy();
      return;
    }

    // compute length of removed rows
    const removedRowsLength = removedRows.length;

    // Resolve every fall cell's target position from the pre-mutation
    // snapshot first, then move them all. Comparing a fall cell's right edge
    // with the next row's left edges in one consistent layout is also more
    // reliable than re-measuring after earlier fall cells were moved.
    const fallMoves = fallCells.map(cell => {
      const cellRect = cellRects.get(cell);
      const nextRow = cell.parent.next;
      const refCell = nextRow.children.reduce((ref, compareCell) => {
        const compareCellRect = cellRects.get(compareCell);
        if (compareCellRect && Math.abs(cellRect.x1 - compareCellRect.x) < ERROR_LIMIT) {
          ref = compareCell;
        }
        return ref;
      }, null);
      return {
        cell,
        nextRow,
        refCell
      };
    });
    fallMoves.forEach(({
      cell,
      nextRow,
      refCell
    }) => {
      nextRow.insertBefore(cell, refCell);
      cell.format('row', nextRow.formats().row);
    });
    removedCells.forEach(cell => {
      cell.remove();
    });
    modifiedCells.forEach(cell => {
      const cellRowspan = parseInt(cell.formats().rowspan, 10);
      cell.format("rowspan", cellRowspan - removedRowsLength);
    });

    // remove selected rows
    removedRows.forEach(row => row.remove());
  }
  tableDestroy() {
    const quill = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.scroll.domNode.parentNode);
    const tableModule = quill.getModule("better-table-plus");
    this.remove();
    tableModule.hideTableTools();
    quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
  }
  insertCell(tableRow, ref) {
    const id = table_cellId();
    const rId = tableRow.formats().row;
    const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, {
      row: rId
    }));
    const cellLine = this.scroll.create(table_TableCellLine.blotName, {
      row: rId,
      cell: id
    });
    tableCell.appendChild(cellLine);
    if (ref) {
      tableRow.insertBefore(tableCell, ref);
    } else {
      tableRow.appendChild(tableCell);
    }
  }
  insertColumn(compareRect, colIndex, isRight = true, editorWrapper) {
    const [body] = this.descendants(TableBody);
    const [tableColGroup] = this.descendants(TableColGroup);
    const tableCols = this.descendants(TableCol);
    let addAsideCells = [];
    let modifiedCells = [];
    let affectedCells = [];
    if (body == null || body.children.head == null) return;
    const tableCells = this.descendants(TableCell);
    const cellRects = measureRelativeRects(tableCells, editorWrapper);
    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell);
      if (isRight) {
        if (Math.abs(cellRect.x1 - compareRect.x1) < ERROR_LIMIT) {
          // the right of selected boundary equal to the right of table cell,
          // add a new table cell right aside this table cell
          addAsideCells.push(cell);
        } else if (compareRect.x1 - cellRect.x > ERROR_LIMIT && compareRect.x1 - cellRect.x1 < -ERROR_LIMIT) {
          // the right of selected boundary is inside this table cell
          // colspan of this table cell will increase 1
          modifiedCells.push(cell);
        }
      } else {
        if (Math.abs(cellRect.x - compareRect.x) < ERROR_LIMIT) {
          // left of selected boundary equal to left of table cell,
          // add a new table cell left aside this table cell
          addAsideCells.push(cell);
        } else if (compareRect.x - cellRect.x > ERROR_LIMIT && compareRect.x - cellRect.x1 < -ERROR_LIMIT) {
          // the left of selected boundary is inside this table cell
          // colspan of this table cell will increase 1
          modifiedCells.push(cell);
        }
      }
    });
    addAsideCells.forEach(cell => {
      const ref = isRight ? cell.next : cell;
      const id = table_cellId();
      const tableRow = cell.parent;
      const rId = tableRow.formats().row;
      const cellFormats = cell.formats();
      const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, {
        row: rId,
        rowspan: cellFormats.rowspan
      }));
      const cellLine = this.scroll.create(table_TableCellLine.blotName, {
        row: rId,
        cell: id,
        rowspan: cellFormats.rowspan
      });
      tableCell.appendChild(cellLine);
      if (ref) {
        tableRow.insertBefore(tableCell, ref);
      } else {
        tableRow.appendChild(tableCell);
      }
      affectedCells.push(tableCell);
    });

    // insert new tableCol
    const tableCol = this.scroll.create(TableCol.blotName, {
      width: getTableOptions(this.scroll).defaultColumnWidth
    });
    let colRef = isRight ? tableCols[colIndex].next : tableCols[colIndex];
    if (colRef) {
      tableColGroup.insertBefore(tableCol, colRef);
    } else {
      tableColGroup.appendChild(tableCol);
    }
    modifiedCells.forEach(cell => {
      const cellColspan = cell.formats().colspan;
      cell.format('colspan', parseInt(cellColspan, 10) + 1);
      affectedCells.push(cell);
    });

    // read each cell's y once after all mutations, then sort by the cached key
    // (instead of two getBoundingClientRect calls per comparison)
    sortByMeasuredKey(affectedCells, cell => cell.domNode.getBoundingClientRect().y);
    this.updateTableWidth();
    return affectedCells;
  }
  insertRow(compareRect, isDown, editorWrapper) {
    const [body] = this.descendants(TableBody);
    if (body == null || body.children.head == null) return;
    const tableCells = this.descendants(TableCell);
    const rId = table_rowId();
    const newRow = this.scroll.create(TableRow.blotName, {
      row: rId
    });
    let addBelowCells = [];
    let modifiedCells = [];
    let affectedCells = [];
    const tableRows = this.rows();
    // snapshot rows and cells before any mutation
    const rowRects = measureRelativeRects(tableRows, editorWrapper);
    const cellRects = measureRelativeRects(tableCells, editorWrapper);
    tableCells.forEach(cell => {
      const cellRect = cellRects.get(cell);
      if (isDown) {
        if (Math.abs(cellRect.y1 - compareRect.y1) < ERROR_LIMIT) {
          addBelowCells.push(cell);
        } else if (compareRect.y1 - cellRect.y > ERROR_LIMIT && compareRect.y1 - cellRect.y1 < -ERROR_LIMIT) {
          modifiedCells.push(cell);
        }
      } else {
        if (Math.abs(cellRect.y - compareRect.y) < ERROR_LIMIT) {
          addBelowCells.push(cell);
        } else if (compareRect.y - cellRect.y > ERROR_LIMIT && compareRect.y - cellRect.y1 < -ERROR_LIMIT) {
          modifiedCells.push(cell);
        }
      }
    });

    // ordered table cells with rect.x, fix error for inserting
    // new table cell in complicated table with wrong order.
    addBelowCells.sort((cellA, cellB) => cellRects.get(cellA).x - cellRects.get(cellB).x);
    addBelowCells.forEach(cell => {
      const cId = table_cellId();
      const cellFormats = cell.formats();
      const tableCell = this.scroll.create(TableCell.blotName, Object.assign({}, CELL_DEFAULT, {
        row: rId,
        colspan: cellFormats.colspan
      }));
      const cellLine = this.scroll.create(table_TableCellLine.blotName, {
        row: rId,
        cell: cId,
        colspan: cellFormats.colspan
      });
      const empty = this.scroll.create(Break.blotName);
      cellLine.appendChild(empty);
      tableCell.appendChild(cellLine);
      newRow.appendChild(tableCell);
      affectedCells.push(tableCell);
    });
    modifiedCells.forEach(cell => {
      const cellRowspan = parseInt(cell.formats().rowspan, 10);
      cell.format("rowspan", cellRowspan + 1);
      affectedCells.push(cell);
    });

    // compareRect describes the pre-mutation layout, so match it against the
    // pre-mutation row snapshot (newRow is not attached yet)
    const refRow = tableRows.find(row => {
      const rowRect = rowRects.get(row);
      if (isDown) {
        return Math.abs(rowRect.y - compareRect.y - compareRect.height) < ERROR_LIMIT;
      } else {
        return Math.abs(rowRect.y - compareRect.y) < ERROR_LIMIT;
      }
    });
    body.insertBefore(newRow, refRow);

    // reordering affectedCells: measure each x once after the row is inserted
    sortByMeasuredKey(affectedCells, cell => cell.domNode.getBoundingClientRect().x);
    return affectedCells;
  }
  mergeCells(compareRect, mergingCells, rowspan, colspan, editorWrapper) {
    const mergedCell = mergingCells.reduce((result, tableCell, index) => {
      if (index !== 0) {
        result && tableCell.moveChildren(result);
        tableCell.remove();
      } else {
        tableCell.format('colspan', colspan);
        tableCell.format('rowspan', rowspan);
        result = tableCell;
      }
      return result;
    }, null);
    let rowId = mergedCell.domNode.getAttribute('data-row');
    let cellId = mergedCell.children.head.domNode.getAttribute('data-cell');
    mergedCell.children.forEach(cellLine => {
      cellLine.format('cell', cellId);
      cellLine.format('row', rowId);
      cellLine.format('colspan', colspan);
      cellLine.format('rowspan', rowspan);
    });
    return mergedCell;
  }
  unmergeCells(unmergingCells, editorWrapper) {
    let cellFormats = {};
    let cellRowspan = 1;
    let cellColspan = 1;

    // Snapshot every cell rect before any mutation. For each merged cell we look
    // in the following rows for the first cell starting at the merged cell's
    // right edge. Taking both edges from the same pre-mutation layout finds the
    // same reference cell as re-measuring after every insertCell did, without a
    // forced reflow per row and per cell.
    const allCells = this.descendants(TableCell);
    const cellRects = measureRelativeRects(allCells, editorWrapper);
    unmergingCells.forEach(tableCell => {
      cellFormats = tableCell.formats();
      cellRowspan = cellFormats.rowspan;
      cellColspan = cellFormats.colspan;
      if (cellColspan > 1) {
        let ref = tableCell.next;
        let row = tableCell.row();
        tableCell.format('colspan', 1);
        for (let i = cellColspan; i > 1; i--) {
          this.insertCell(row, ref);
        }
      }
      if (cellRowspan > 1) {
        let i = cellRowspan;
        let nextRow = tableCell.row().next;
        // the merged cell's right edge, taken before it was split into columns
        const compareRect = cellRects.get(tableCell);
        while (i > 1) {
          let refInNextRow = nextRow.children.reduce((result, cell) => {
            const cellRect = cellRects.get(cell);
            if (cellRect && Math.abs(compareRect.x1 - cellRect.x) < ERROR_LIMIT) {
              result = cell;
            }
            return result;
          }, null);
          for (let i = cellColspan; i > 0; i--) {
            this.insertCell(nextRow, refInNextRow);
          }
          i -= 1;
          nextRow = nextRow.next;
        }
        tableCell.format('rowspan', 1);
      }
    });
  }
  rows() {
    const body = this.children.tail;
    if (body == null) return [];
    return body.children.map(row => row);
  }
}
table_TableContainer.blotName = "table-container";
table_TableContainer.className = "quill-better-table";
table_TableContainer.tagName = "TABLE";
class TableViewWrapper extends Container {
  // The wrapper's horizontal scroll is handled by the module, on the wrapper
  // of the table whose tools are shown only (see showTableTools).
  table() {
    return this.children.head;
  }
}
TableViewWrapper.blotName = "table-view";
TableViewWrapper.className = "quill-better-table-wrapper";
TableViewWrapper.tagName = "DIV";
TableViewWrapper.allowedChildren = [table_TableContainer];
table_TableContainer.requiredContainer = TableViewWrapper;
table_TableContainer.allowedChildren = [TableBody, TableColGroup];
TableBody.requiredContainer = table_TableContainer;
TableBody.allowedChildren = [TableRow];
TableRow.requiredContainer = TableBody;
TableRow.allowedChildren = [TableCell];
TableCell.requiredContainer = TableRow;
TableCell.allowedChildren = [table_TableCellLine, header];
table_TableCellLine.requiredContainer = TableCell;
TableColGroup.allowedChildren = [TableCol];
TableColGroup.requiredContainer = table_TableContainer;
TableCol.requiredContainer = TableColGroup;

/**
 * Sort items in place by a key that is read once per item (e.g. a layout
 * measurement), instead of re-reading it inside the comparator.
 */
function sortByMeasuredKey(items, getKey) {
  const keys = new Map(items.map(item => [item, getKey(item)]));
  items.sort((a, b) => keys.get(a) - keys.get(b));
  return items;
}
function table_rowId() {
  const id = Math.random().toString(36).slice(2, 6);
  return `row-${id}`;
}
function table_cellId() {
  const id = Math.random().toString(36).slice(2, 6);
  return `cell-${id}`;
}

// CONCATENATED MODULE: ./src/modules/table-column-tool.js





class table_column_tool_TableColumnTool {
  constructor(table, quill, options) {
    if (!table) return null;
    this.table = table;
    this.quill = quill;
    this.options = options;
    this.domNode = null;
    this.initColTool();
  }
  initColTool() {
    const parent = this.quill.root.parentNode;
    this.domNode = document.createElement('div');
    this.domNode.classList.add('qlbt-col-tool');
    // the tool cells are sized in % of the tool width, so set it first
    this.updatePosition();
    this.updateToolCells();
    parent.appendChild(this.domNode);
    clipToScrollArea([this.domNode], this.quill.root);
  }

  // Place the tool just above the table. Called again when the editor
  // scrolls, so the tool follows the table (#10).
  updatePosition() {
    const parent = this.quill.root.parentNode;
    const containerRect = parent.getBoundingClientRect();
    const tableViewRect = this.table.parentNode.getBoundingClientRect();
    css(this.domNode, {
      width: `${tableViewRect.width}px`,
      height: `${COL_TOOL_HEIGHT}px`,
      left: `${tableViewRect.left - containerRect.left + parent.scrollLeft}px`,
      top: `${tableViewRect.top - containerRect.top + parent.scrollTop - COL_TOOL_HEIGHT - 5}px`
    });
    clipToScrollArea([this.domNode], this.quill.root);
  }

  // Every tool cell gets a resize handle. Whether the last one is shown
  // depends on the table mode, see updateLastHolder().
  createToolCell() {
    const toolCell = document.createElement('div');
    toolCell.classList.add('qlbt-col-tool-cell');
    const resizeHolder = document.createElement('div');
    resizeHolder.classList.add('qlbt-col-tool-cell-holder');
    css(toolCell, {
      'height': `${COL_TOOL_CELL_HEIGHT}px`
    });
    toolCell.appendChild(resizeHolder);
    return toolCell;
  }
  updateToolCells() {
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const CellsInFirstRow = tableContainer.children.tail.children.head.children;
    const tableCols = tableContainer.colGroup().children;
    const cellsNumber = computeCellsNumber(CellsInFirstRow);
    let existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'));
    const totalCount = Math.max(cellsNumber, existCells.length);

    // Pass 1 (reads only): measure the table and every column once, walking
    // the colgroup linked list a single time instead of calling at(index) per
    // column.
    // Tool cell widths are % of the tool, which spans the table's wrapper.
    // A table narrower or wider than its wrapper (fullWidth: false) still
    // gets tool cells that line up with its columns.
    const tableWidth = parseFloat(this.domNode.style.width) || tableContainer.children.tail.domNode.clientWidth;
    const colWidths = [];
    tableCols.forEach(col => {
      if (colWidths.length < totalCount) {
        colWidths.push(col.domNode.clientWidth);
      }
    });
    const widthRate = index => {
      const colWidth = colWidths[index];
      return `${(colWidth / tableWidth * 100).toFixed(2)}%`;
    };

    // Pass 2 (writes only): create, update or remove tool cells.
    for (let index = 0; index < totalCount; index++) {
      if (!existCells[index]) {
        const toolCell = this.createToolCell();
        // set tool cell min-width
        css(toolCell, {
          'min-width': widthRate(index)
        });
        this.domNode.appendChild(toolCell);
        this.addColCellHolderHandler(toolCell);
      } else if (index >= cellsNumber) {
        existCells[index].remove();
      } else {
        // set tool cell min-width
        css(existCells[index], {
          'min-width': widthRate(index)
        });
      }
    }
    this.updateLastHolder();
  }

  // The handle on the right edge of the last column changes the table width
  // (#17, #3). That only means something with fullWidth: false: a full-width
  // table always spans the editor, so a wider last column would be scaled
  // straight back. There the handle is hidden and the boundaries between
  // columns are the only handles.
  updateLastHolder() {
    const {
      fullWidth
    } = getTableOptions(this.quill.scroll);
    const cells = this.colToolCells();
    cells.forEach((cell, index) => {
      const isLast = index === cells.length - 1;
      const holder = cell.querySelector('.qlbt-col-tool-cell-holder');
      if (holder) holder.style.display = isLast && fullWidth ? 'none' : '';
    });
  }
  destroy() {
    this.domNode.remove();
    return null;
  }
  addColCellHolderHandler(cell) {
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const $holder = cell.querySelector(".qlbt-col-tool-cell-holder");
    let dragging = false;
    let x0 = 0;
    let x = 0;
    let delta = 0;
    let width0 = 0;
    let nextWidth0 = null;
    // helpLine relation varrible
    let tableRect = {};
    let cellRect = {};
    let $helpLine = null;
    const handleDrag = e => {
      e.preventDefault();
      if (dragging) {
        x = e.clientX;
        if (width0 + x - x0 >= CELL_MIN_WIDTH) {
          delta = Math.round(x - x0);
        } else {
          delta = CELL_MIN_WIDTH - width0;
        }
        // keep the neighbouring column at least CELL_MIN_WIDTH wide
        if (nextWidth0 !== null && nextWidth0 - delta < CELL_MIN_WIDTH) {
          delta = nextWidth0 - CELL_MIN_WIDTH;
        }
        css($helpLine, {
          'left': `${cellRect.left + cellRect.width - 1 + delta}px`
        });
      }
    };
    const handleMouseup = e => {
      e.preventDefault();
      // Always detach the drag listeners and the help line first, so an error
      // below can't leave the line stuck to the cursor.
      document.removeEventListener('mousemove', handleDrag, false);
      document.removeEventListener('mouseup', handleMouseup, false);
      if ($helpLine) $helpLine.remove();
      $helpLine = null;
      tableRect = {};
      cellRect = {};
      if (dragging) {
        const existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'));
        const colIndex = existCells.indexOf(cell);
        const colBlot = tableContainer.colGroup().children.at(colIndex);
        const nextColBlot = colBlot ? colBlot.next : null;

        // The last column has no right-hand neighbour: only resize the
        // column itself instead of reading `colBlot.next` and throwing.
        const nextCell = nextColBlot ? nextColBlot.domNode : null;
        const nextCellWidth = nextCell ? nextCell.clientWidth : 0;

        // fullWidth: false sizes the table from its pixel column widths. A
        // table that still has % columns (pasted, or saved in full-width
        // mode) would ignore the new width, so pin every column to the
        // pixels it has now first.
        if (!getTableOptions(this.quill.scroll).fullWidth) {
          this.pinColumnsToPixels(tableContainer);
        }
        if (colBlot) {
          colBlot.format('width', width0 + delta);
          css(cell, {
            'min-width': `${width0 + delta}px`
          });
        }
        if (nextColBlot) {
          nextColBlot.format('width', nextCellWidth - delta);
          css(nextCell, {
            'min-width': `${nextCellWidth - delta}px`
          });
        }
      }
      x0 = 0;
      x = 0;
      delta = 0;
      width0 = 0;
      nextWidth0 = null;
      dragging = false;
      $holder.classList.remove('dragging');
      tableContainer.updateTableWidth();
      // In fullWidth: false the table width follows its columns. Apply it now
      // rather than on the next tick, so updateToolCells() below measures the
      // new width and the tool cells line up with the columns.
      if (!getTableOptions(this.quill.scroll).fullWidth) {
        tableContainer.applyFixedTableWidth();
      }
      const tableSelection = this.quill.getModule('better-table-plus').tableSelection;
      tableSelection && tableSelection.clearSelection();
      this.updateToolCells();
    };
    const handleMousedown = e => {
      // Without this the browser can start a native drag of the selected
      // text instead, and the mouseup that ends the resize never arrives.
      e.preventDefault();
      document.addEventListener('mousemove', handleDrag, false);
      document.addEventListener('mouseup', handleMouseup, false);
      tableRect = this.table.getBoundingClientRect();
      cellRect = cell.getBoundingClientRect();
      $helpLine = document.createElement('div');
      css($helpLine, {
        position: 'fixed',
        top: `${cellRect.top}px`,
        left: `${cellRect.left + cellRect.width - 1}px`,
        zIndex: '100',
        height: `${tableRect.height + COL_TOOL_HEIGHT + 4}px`,
        width: '1px',
        backgroundColor: PRIMARY_COLOR
      });
      document.body.appendChild($helpLine);
      dragging = true;
      x0 = e.clientX;
      // whole pixels, so stored widths stay readable (no 220.984375)
      width0 = Math.round(cellRect.width);
      const existCells = Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'));
      const colBlot = tableContainer.colGroup().children.at(existCells.indexOf(cell));
      nextWidth0 = colBlot && colBlot.next ? colBlot.next.domNode.clientWidth : null;
      $holder.classList.add('dragging');
    };
    if ($holder !== null) {
      $holder.addEventListener('mousedown', handleMousedown, false);
    }
  }
  pinColumnsToPixels(tableContainer) {
    const cols = [];
    const widths = [];
    let allPixels = true;
    tableContainer.colGroup().children.forEach(col => {
      const width = col.domNode.getAttribute('width') || '';
      if (/%$/.test(width) || !(parseFloat(width) > 0)) allPixels = false;
      cols.push(col);
      widths.push(col.domNode.clientWidth);
    });
    if (allPixels) return;
    cols.forEach((col, index) => col.format('width', widths[index]));
  }
  colToolCells() {
    return Array.from(this.domNode.querySelectorAll('.qlbt-col-tool-cell'));
  }
}
function computeCellsNumber(CellsInFirstRow) {
  return CellsInFirstRow.reduce((sum, cell) => {
    const cellColspan = cell.formats().colspan;
    sum = sum + parseInt(cellColspan, 10);
    return sum;
  }, 0);
}
// CONCATENATED MODULE: ./src/modules/table-selection.js




const table_selection_PRIMARY_COLOR = '#0589f3';
const LINE_POSITIONS = ['left', 'right', 'top', 'bottom'];
const table_selection_ERROR_LIMIT = 2;
class table_selection_TableSelection {
  constructor(table, quill, options) {
    if (!table) return null;
    this.table = table;
    this.quill = quill;
    this.options = options;
    this.boundary = {}; // params for selected square
    this.selectedTds = []; // array for selected table-cells
    this.dragging = false;
    this.selectingHandler = this.mouseDownHandler.bind(this);
    this.clearSelectionHandler = this.clearSelection.bind(this);
    this.helpLinesInitial();
    this.quill.root.addEventListener('mousedown', this.selectingHandler, false);
    this.quill.on('text-change', this.clearSelectionHandler);
  }
  helpLinesInitial() {
    let parent = this.quill.root.parentNode;
    LINE_POSITIONS.forEach(direction => {
      this[direction] = document.createElement('div');
      this[direction].classList.add('qlbt-selection-line');
      this[direction].classList.add('qlbt-selection-line-' + direction);
      css(this[direction], {
        position: 'absolute',
        display: 'none',
        'background-color': table_selection_PRIMARY_COLOR
      });
      parent.appendChild(this[direction]);
    });
  }
  mouseDownHandler(e) {
    if (e.button !== 0 || !e.target.closest(".quill-better-table")) return;
    const startTd = e.target.closest('td[data-row]');
    if (!startTd || !this.table.contains(startTd)) return;

    // a previous drag may not have seen its mouseup (e.g. released outside
    // the window); make sure its listeners are gone before starting again
    this.stopDragging();

    // measure every cell once per drag instead of on every mousemove
    this.dragCellRects = this.measureCells();
    const startTdRect = this.findCellRect(startTd);
    this.dragging = true;
    this.dragStartTd = startTd;
    this.dragStartRect = startTdRect;
    this.dragLastEndTd = startTd;
    this.dragPendingEndTd = null;
    this.dragFrame = null;
    this.boundary = computeBoundaryFromRects(startTdRect, startTdRect);
    this.correctBoundary(this.dragCellRects);
    this.selectedTds = this.computeSelectedTds(this.dragCellRects);
    this.repositionHelpLines();
    this.dragMoveHandler = this.dragMove.bind(this);
    this.dragEndHandler = this.dragEnd.bind(this);
    this.dragScrollHandler = this.dragScroll.bind(this);
    // listen on document so a mouseup outside the editor still ends the drag
    document.addEventListener('mousemove', this.dragMoveHandler, false);
    document.addEventListener('mouseup', this.dragEndHandler, false);
    // cached rects go stale if anything scrolls while dragging
    document.addEventListener('scroll', this.dragScrollHandler, true);
  }
  dragMove(e) {
    if (!this.dragging) return;
    const endTd = e.target && e.target.closest && e.target.closest('td[data-row]');
    // ignore borders, colgroup, other tables and anything outside the table
    if (!endTd || !this.table.contains(endTd)) return;
    // nothing to do while the pointer stays inside the same cell
    if (endTd === this.dragLastEndTd && this.dragPendingEndTd === null) return;
    this.dragPendingEndTd = endTd;
    if (this.dragFrame === null) {
      this.dragFrame = requestAnimationFrame(() => {
        this.dragFrame = null;
        this.flushDragUpdate();
      });
    }
  }
  flushDragUpdate() {
    const endTd = this.dragPendingEndTd;
    this.dragPendingEndTd = null;
    if (!endTd || endTd === this.dragLastEndTd) return;
    this.dragLastEndTd = endTd;
    if (!this.dragCellRects) {
      this.dragCellRects = this.measureCells();
      this.dragStartRect = this.findCellRect(this.dragStartTd);
    }
    const endTdRect = this.findCellRect(endTd);
    this.boundary = computeBoundaryFromRects(this.dragStartRect, endTdRect);
    this.correctBoundary(this.dragCellRects);
    this.selectedTds = this.computeSelectedTds(this.dragCellRects);
    this.repositionHelpLines();

    // avoid select text in multiple table-cell
    if (this.dragStartTd !== endTd) {
      this.quill.blur();
    }
  }
  dragEnd() {
    if (this.dragFrame !== null) {
      cancelAnimationFrame(this.dragFrame);
      this.dragFrame = null;
      // apply the last hovered cell so the final selection is not one frame behind
      this.flushDragUpdate();
    }
    this.stopDragging();
  }
  dragScroll() {
    // re-measure lazily on the next selection change
    this.dragCellRects = null;
  }
  stopDragging() {
    if (this.dragFrame != null) {
      cancelAnimationFrame(this.dragFrame);
    }
    if (this.dragMoveHandler) {
      document.removeEventListener('mousemove', this.dragMoveHandler, false);
      document.removeEventListener('mouseup', this.dragEndHandler, false);
      document.removeEventListener('scroll', this.dragScrollHandler, true);
    }
    this.dragMoveHandler = null;
    this.dragEndHandler = null;
    this.dragScrollHandler = null;
    this.dragFrame = null;
    this.dragPendingEndTd = null;
    this.dragLastEndTd = null;
    this.dragStartTd = null;
    this.dragStartRect = null;
    this.dragCellRects = null;
    this.dragging = false;
  }

  // read the rect of every cell, relative to the editor container, reading
  // the container rect only once
  measureCells() {
    const container = this.quill.root.parentNode;
    const containerRect = container.getBoundingClientRect();
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    return tableContainer.descendants(TableCell).map(tableCell => ({
      cell: tableCell,
      rect: getRelativeRect(tableCell.domNode.getBoundingClientRect(), container, containerRect)
    }));
  }
  findCellRect(td) {
    const cached = this.dragCellRects && this.dragCellRects.find(item => item.cell.domNode === td);
    if (cached) return cached.rect;
    return getRelativeRect(td.getBoundingClientRect(), this.quill.root.parentNode);
  }
  correctBoundary(cellRects = this.measureCells()) {
    cellRects.forEach(({
      rect
    }) => {
      let {
        x,
        y,
        width,
        height
      } = rect;
      let isCellIntersected = (x + table_selection_ERROR_LIMIT >= this.boundary.x && x + table_selection_ERROR_LIMIT <= this.boundary.x1 || x - table_selection_ERROR_LIMIT + width >= this.boundary.x && x - table_selection_ERROR_LIMIT + width <= this.boundary.x1) && (y + table_selection_ERROR_LIMIT >= this.boundary.y && y + table_selection_ERROR_LIMIT <= this.boundary.y1 || y - table_selection_ERROR_LIMIT + height >= this.boundary.y && y - table_selection_ERROR_LIMIT + height <= this.boundary.y1);
      if (isCellIntersected) {
        this.boundary = computeBoundaryFromRects(this.boundary, {
          x,
          y,
          width,
          height
        });
      }
    });
  }
  computeSelectedTds(cellRects = this.measureCells()) {
    return cellRects.reduce((selectedCells, {
      cell,
      rect
    }) => {
      let {
        x,
        y,
        width,
        height
      } = rect;
      let isCellIncluded = x + table_selection_ERROR_LIMIT >= this.boundary.x && x - table_selection_ERROR_LIMIT + width <= this.boundary.x1 && y + table_selection_ERROR_LIMIT >= this.boundary.y && y - table_selection_ERROR_LIMIT + height <= this.boundary.y1;
      if (isCellIncluded) {
        selectedCells.push(cell);
      }
      return selectedCells;
    }, []);
  }
  repositionHelpLines() {
    const tableViewScrollLeft = this.table.parentNode.scrollLeft;
    css(this.left, {
      display: 'block',
      left: `${this.boundary.x - tableViewScrollLeft - 1}px`,
      top: `${this.boundary.y}px`,
      height: `${this.boundary.height + 1}px`,
      width: '1px'
    });
    css(this.right, {
      display: 'block',
      left: `${this.boundary.x1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y}px`,
      height: `${this.boundary.height + 1}px`,
      width: '1px'
    });
    css(this.top, {
      display: 'block',
      left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y}px`,
      width: `${this.boundary.width + 1}px`,
      height: '1px'
    });
    css(this.bottom, {
      display: 'block',
      left: `${this.boundary.x - 1 - tableViewScrollLeft}px`,
      top: `${this.boundary.y1 + 1}px`,
      width: `${this.boundary.width + 1}px`,
      height: '1px'
    });
    clipToScrollArea(LINE_POSITIONS.map(direction => this[direction]), this.quill.root);
    this.helpLinesShown = true;
  }

  // based on selectedTds compute positions of help lines
  // It is useful when selectedTds are not changed
  refreshHelpLinesPosition() {
    const startRect = getRelativeRect(this.selectedTds[0].domNode.getBoundingClientRect(), this.quill.root.parentNode);
    const endRect = getRelativeRect(this.selectedTds[this.selectedTds.length - 1].domNode.getBoundingClientRect(), this.quill.root.parentNode);
    this.boundary = computeBoundaryFromRects(startRect, endRect);
    this.repositionHelpLines();
  }
  destroy() {
    this.stopDragging();
    LINE_POSITIONS.forEach(direction => {
      this[direction].remove();
      this[direction] = null;
    });
    this.quill.root.removeEventListener('mousedown', this.selectingHandler, false);
    this.quill.off('text-change', this.clearSelectionHandler);
    return null;
  }
  setSelection(startRect, endRect) {
    this.boundary = computeBoundaryFromRects(getRelativeRect(startRect, this.quill.root.parentNode), getRelativeRect(endRect, this.quill.root.parentNode));
    const cellRects = this.measureCells();
    this.correctBoundary(cellRects);
    this.selectedTds = this.computeSelectedTds(cellRects);
    this.repositionHelpLines();
  }
  clearSelection() {
    // Runs on every text-change: nothing to hide or reset when no
    // selection is shown, so skip the style writes on each keystroke.
    if (!this.helpLinesShown && this.selectedTds.length === 0) return;
    this.helpLinesShown = false;
    this.boundary = {};
    this.selectedTds = [];
    LINE_POSITIONS.forEach(direction => {
      this[direction] && css(this[direction], {
        display: 'none'
      });
    });
  }
}
function computeBoundaryFromRects(startRect, endRect) {
  let x = Math.min(startRect.x, endRect.x, startRect.x + startRect.width - 1, endRect.x + endRect.width - 1);
  let x1 = Math.max(startRect.x, endRect.x, startRect.x + startRect.width - 1, endRect.x + endRect.width - 1);
  let y = Math.min(startRect.y, endRect.y, startRect.y + startRect.height - 1, endRect.y + endRect.height - 1);
  let y1 = Math.max(startRect.y, endRect.y, startRect.y + startRect.height - 1, endRect.y + endRect.height - 1);
  let width = x1 - x;
  let height = y1 - y;
  return {
    x,
    x1,
    y,
    y1,
    width,
    height
  };
}
// EXTERNAL MODULE: ./src/assets/icons/icon_operation_1.svg
var icon_operation_1 = __webpack_require__(1);
var icon_operation_1_default = /*#__PURE__*/__webpack_require__.n(icon_operation_1);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_2.svg
var icon_operation_2 = __webpack_require__(2);
var icon_operation_2_default = /*#__PURE__*/__webpack_require__.n(icon_operation_2);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_3.svg
var icon_operation_3 = __webpack_require__(3);
var icon_operation_3_default = /*#__PURE__*/__webpack_require__.n(icon_operation_3);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_4.svg
var icon_operation_4 = __webpack_require__(4);
var icon_operation_4_default = /*#__PURE__*/__webpack_require__.n(icon_operation_4);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_5.svg
var icon_operation_5 = __webpack_require__(5);
var icon_operation_5_default = /*#__PURE__*/__webpack_require__.n(icon_operation_5);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_6.svg
var icon_operation_6 = __webpack_require__(6);
var icon_operation_6_default = /*#__PURE__*/__webpack_require__.n(icon_operation_6);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_7.svg
var icon_operation_7 = __webpack_require__(7);
var icon_operation_7_default = /*#__PURE__*/__webpack_require__.n(icon_operation_7);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_8.svg
var icon_operation_8 = __webpack_require__(8);
var icon_operation_8_default = /*#__PURE__*/__webpack_require__.n(icon_operation_8);

// EXTERNAL MODULE: ./src/assets/icons/icon_operation_9.svg
var icon_operation_9 = __webpack_require__(9);
var icon_operation_9_default = /*#__PURE__*/__webpack_require__.n(icon_operation_9);

// CONCATENATED MODULE: ./src/utils/table-util.js

function getColToolCellIndexByBoundary(cells, boundary, conditionFn, container) {
  const containerRect = container.getBoundingClientRect();
  return cells.reduce((findIndex, cell, index) => {
    let cellRect = getRelativeRect(cell.getBoundingClientRect(), container, containerRect);
    if (conditionFn(cellRect, boundary)) {
      findIndex = index;
    }
    return findIndex;
  }, false);
}
function getColToolCellIndexesByBoundary(cells, boundary, conditionFn, container) {
  const containerRect = container.getBoundingClientRect();
  return cells.reduce((findIndexes, cell, index) => {
    let cellRect = getRelativeRect(cell.getBoundingClientRect(), container, containerRect);
    if (conditionFn(cellRect, boundary)) {
      findIndexes.push(index);
    }
    return findIndexes;
  }, []);
}

// CONCATENATED MODULE: ./src/modules/table-operation-menu.js



// svg icons











const MENU_MIN_HEIGHT = 150;
const MENU_WIDTH = 200;
const DEFAULT_CELL_COLORS = ['white', 'red', 'yellow', 'blue'];
const DEFAULT_COLOR_SUBTITLE = 'Background Colors';
const MENU_ITEMS_DEFAULT = {
  insertColumnRight: {
    text: 'Insert column right',
    iconSrc: icon_operation_1_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      let colIndex = getColToolCellIndexByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
        return Math.abs(cellRect.x + cellRect.width - boundary.x1) <= ERROR_LIMIT;
      }, this.quill.root.parentNode);
      const newColumn = tableContainer.insertColumn(this.boundary, colIndex, true, this.quill.root.parentNode);
      this.tableColumnTool.updateToolCells();
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      this.quill.setSelection(this.quill.getIndex(newColumn[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
      this.tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
    }
  },
  insertColumnLeft: {
    text: 'Insert column left',
    iconSrc: icon_operation_2_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      let colIndex = getColToolCellIndexByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
        return Math.abs(cellRect.x - boundary.x) <= ERROR_LIMIT;
      }, this.quill.root.parentNode);
      const newColumn = tableContainer.insertColumn(this.boundary, colIndex, false, this.quill.root.parentNode);
      this.tableColumnTool.updateToolCells();
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      this.quill.setSelection(this.quill.getIndex(newColumn[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
      this.tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
    }
  },
  insertRowUp: {
    text: 'Insert row up',
    iconSrc: icon_operation_3_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      const affectedCells = tableContainer.insertRow(this.boundary, false, this.quill.root.parentNode);
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      this.quill.setSelection(this.quill.getIndex(affectedCells[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
      this.tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
    }
  },
  insertRowDown: {
    text: 'Insert row down',
    iconSrc: icon_operation_4_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      const affectedCells = tableContainer.insertRow(this.boundary, true, this.quill.root.parentNode);
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      this.quill.setSelection(this.quill.getIndex(affectedCells[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
      this.tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
    }
  },
  mergeCells: {
    text: 'Merge selected cells',
    iconSrc: icon_operation_5_default.a,
    handler() {
      this.quill.getModule('better-table-plus').mergeSelectedCells();
    }
  },
  unmergeCells: {
    text: 'Unmerge cells',
    iconSrc: icon_operation_6_default.a,
    handler() {
      this.quill.getModule('better-table-plus').unmergeSelectedCells();
    }
  },
  deleteColumn: {
    text: 'Delete selected columns',
    iconSrc: icon_operation_7_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      let colIndexes = getColToolCellIndexesByBoundary(this.columnToolCells, this.boundary, (cellRect, boundary) => {
        return cellRect.x + ERROR_LIMIT > boundary.x && cellRect.x + cellRect.width - ERROR_LIMIT < boundary.x1;
      }, this.quill.root.parentNode);
      let isDeleteTable = tableContainer.deleteColumns(this.boundary, colIndexes, this.quill.root.parentNode);
      if (!isDeleteTable) {
        this.tableColumnTool.updateToolCells();
        this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
        this.tableSelection.clearSelection();
      }
    }
  },
  deleteRow: {
    text: 'Delete selected rows',
    iconSrc: icon_operation_8_default.a,
    handler() {
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      tableContainer.deleteRow(this.boundary, this.quill.root.parentNode);
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      this.tableSelection.clearSelection();
    }
  },
  deleteTable: {
    text: 'Delete table',
    iconSrc: icon_operation_9_default.a,
    handler() {
      const betterTableModule = this.quill.getModule('better-table-plus');
      const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
      betterTableModule.hideTableTools();
      tableContainer.remove();
      this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    }
  }
};
class table_operation_menu_TableOperationMenu {
  constructor(params, quill, options) {
    const betterTableModule = quill.getModule('better-table-plus');
    this.tableSelection = betterTableModule.tableSelection;
    this.table = params.table;
    this.quill = quill;
    this.options = options;
    this.menuItems = Object.assign({}, MENU_ITEMS_DEFAULT, options.items);
    this.tableColumnTool = betterTableModule.columnTool;
    this.boundary = this.tableSelection.boundary;
    this.selectedTds = this.tableSelection.selectedTds;
    this.destroyHandler = this.destroy.bind(this);
    this.columnToolCells = this.tableColumnTool.colToolCells();
    this.colorSubTitle = options.color && options.color.text ? options.color.text : DEFAULT_COLOR_SUBTITLE;
    this.cellColors = options.color && options.color.colors ? options.color.colors : DEFAULT_CELL_COLORS;
    this.menuInitial(params);
    this.mount();
    document.addEventListener("click", this.destroyHandler, false);
  }
  mount() {
    document.body.appendChild(this.domNode);
  }
  destroy() {
    this.domNode.remove();
    document.removeEventListener("click", this.destroyHandler, false);
    return null;
  }
  menuInitial({
    table,
    left,
    top
  }) {
    this.domNode = document.createElement('div');
    this.domNode.classList.add('qlbt-operation-menu');
    css(this.domNode, {
      position: 'absolute',
      left: `${left}px`,
      top: `${top}px`,
      'min-height': `${MENU_MIN_HEIGHT}px`,
      width: `${MENU_WIDTH}px`
    });
    for (let name in this.menuItems) {
      if (this.menuItems[name]) {
        this.domNode.appendChild(this.menuItemCreator(Object.assign({}, MENU_ITEMS_DEFAULT[name], this.menuItems[name])));
        if (['insertRowDown', 'unmergeCells'].indexOf(name) > -1) {
          this.domNode.appendChild(dividingCreator());
        }
      }
    }

    // if colors option is false, disabled bg color
    if (this.options.color && this.options.color !== false) {
      this.domNode.appendChild(dividingCreator());
      this.domNode.appendChild(subTitleCreator(this.colorSubTitle));
      this.domNode.appendChild(this.colorsItemCreator(this.cellColors));
    }

    // create dividing line
    function dividingCreator() {
      const dividing = document.createElement('div');
      dividing.classList.add('qlbt-operation-menu-dividing');
      return dividing;
    }

    // create subtitle for menu
    function subTitleCreator(title) {
      const subTitle = document.createElement('div');
      subTitle.classList.add('qlbt-operation-menu-subtitle');
      subTitle.innerText = title;
      return subTitle;
    }
  }
  colorsItemCreator(colors) {
    const self = this;
    const node = document.createElement('div');
    node.classList.add('qlbt-operation-color-picker');
    colors.forEach(color => {
      let colorBox = colorBoxCreator(color);
      node.appendChild(colorBox);
    });
    function colorBoxCreator(color) {
      const box = document.createElement('div');
      box.classList.add('qlbt-operation-color-picker-item');
      box.setAttribute('data-color', color);
      box.style.backgroundColor = color;
      box.addEventListener('click', function () {
        const selectedTds = self.tableSelection.selectedTds;
        if (selectedTds && selectedTds.length > 0) {
          selectedTds.forEach(tableCell => {
            tableCell.format('cell-bg', color);
          });
        }
      }, false);
      return box;
    }
    return node;
  }
  menuItemCreator({
    text,
    iconSrc,
    handler
  }) {
    const node = document.createElement('div');
    node.classList.add('qlbt-operation-menu-item');
    const iconSpan = document.createElement('span');
    iconSpan.classList.add('qlbt-operation-menu-icon');
    iconSpan.innerHTML = iconSrc;
    const textSpan = document.createElement('span');
    textSpan.classList.add('qlbt-operation-menu-text');
    textSpan.innerText = text;
    node.appendChild(iconSpan);
    node.appendChild(textSpan);
    node.addEventListener('click', handler.bind(this), false);
    return node;
  }
}
// CONCATENATED MODULE: ./src/modules/table-toolbar-picker.js
// Grid picker for the toolbar: hover or arrow keys pick rows x columns,
// click or Enter inserts the table. Opt-in through the `toolbarPicker` option.

const TOOLBAR_FORMAT = 'better-table-plus';
const DEFAULTS = {
  maxRows: 8,
  maxColumns: 8
};
const ICON = '<svg viewBox="0 0 18 18"><rect class="ql-stroke" height="12" width="12" x="3" y="3"></rect>' + '<rect class="ql-fill" height="2" width="3" x="5" y="5"></rect>' + '<rect class="ql-fill" height="2" width="4" x="9" y="5"></rect>' + '<g class="ql-fill ql-transparent"><rect height="2" width="3" x="5" y="8"></rect>' + '<rect height="2" width="4" x="9" y="8"></rect><rect height="2" width="3" x="5" y="11"></rect>' + '<rect height="2" width="4" x="9" y="11"></rect></g></svg>';
function clampSize(value, fallback) {
  const n = Math.floor(Number(value));
  return n >= 1 && n <= 50 ? n : fallback;
}
class TableToolbarPicker {
  constructor(quill, tableModule, options) {
    this.quill = quill;
    this.tableModule = tableModule;
    const opts = options === true ? {} : options;
    this.maxRows = clampSize(opts.maxRows, DEFAULTS.maxRows);
    this.maxColumns = clampSize(opts.maxColumns, DEFAULTS.maxColumns);
    this.rows = 0;
    this.columns = 0;
    this.picker = null;
    this.button = null;
    const toolbar = quill.getModule('toolbar');
    if (!toolbar || !toolbar.container) return;
    this.toolbar = toolbar;
    const button = toolbar.container.querySelector(`button.ql-${TOOLBAR_FORMAT}`);
    if (!button) {
      // eslint-disable-next-line no-console
      console.warn(`toolbarPicker: no "${TOOLBAR_FORMAT}" button in the toolbar.`);
      return;
    }
    this.button = button;
    if (!button.innerHTML.trim()) button.innerHTML = ICON;
    button.setAttribute('aria-haspopup', 'true');
    button.setAttribute('aria-expanded', 'false');
    if (!button.hasAttribute('aria-label')) button.setAttribute('aria-label', 'Insert table');
    this.toggle = this.toggle.bind(this);
    this.handleDocumentMouseDown = this.handleDocumentMouseDown.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    // The toolbar is built before this module, so it skipped the button as an
    // unknown format. Register the handler, then attach the button once.
    toolbar.addHandler(TOOLBAR_FORMAT, this.toggle);
    const attached = toolbar.controls.some(([, input]) => input === button);
    if (!attached) toolbar.attach(button);
  }
  toggle() {
    if (this.picker) this.close();else this.open();
  }
  open() {
    const host = this.button.parentNode;
    host.classList.add('qlbt-toolbar-picker-host');
    const picker = document.createElement('div');
    picker.className = 'qlbt-toolbar-picker';
    picker.setAttribute('role', 'grid');
    picker.setAttribute('aria-label', 'Table size');
    const grid = document.createElement('div');
    grid.className = 'qlbt-toolbar-picker-grid';
    grid.style.gridTemplateColumns = `repeat(${this.maxColumns}, 1fr)`;
    const fragment = document.createDocumentFragment();
    for (let r = 1; r <= this.maxRows; r++) {
      for (let c = 1; c <= this.maxColumns; c++) {
        const cell = document.createElement('span');
        cell.className = 'qlbt-toolbar-picker-cell';
        cell.dataset.row = r;
        cell.dataset.column = c;
        fragment.appendChild(cell);
      }
    }
    grid.appendChild(fragment);
    const label = document.createElement('div');
    label.className = 'qlbt-toolbar-picker-label';
    picker.appendChild(grid);
    picker.appendChild(label);
    picker.style.left = `${this.button.offsetLeft}px`;
    host.appendChild(picker);
    this.picker = picker;
    this.grid = grid;
    this.cells = Array.from(grid.children);
    this.label = label;
    this.rows = this.columns = 0;
    this.select(1, 1);

    // Keep editor focus (and so its selection) while using the picker.
    picker.addEventListener('mousedown', evt => evt.preventDefault());
    grid.addEventListener('mouseover', evt => {
      const {
        row,
        column
      } = evt.target.dataset;
      if (row) this.select(Number(row), Number(column));
    });
    grid.addEventListener('click', evt => {
      const {
        row,
        column
      } = evt.target.dataset;
      if (row) this.insert(Number(row), Number(column));
    });
    document.addEventListener('mousedown', this.handleDocumentMouseDown, true);
    // Capture phase so arrow keys and Enter don't also reach the editor.
    document.addEventListener('keydown', this.handleKeyDown, true);
    this.button.setAttribute('aria-expanded', 'true');
    this.button.classList.add('qlbt-toolbar-picker-open');
  }
  close() {
    if (!this.picker) return;
    document.removeEventListener('mousedown', this.handleDocumentMouseDown, true);
    document.removeEventListener('keydown', this.handleKeyDown, true);
    this.picker.remove();
    this.picker = this.grid = this.cells = this.label = null;
    this.button.setAttribute('aria-expanded', 'false');
    this.button.classList.remove('qlbt-toolbar-picker-open');
  }
  select(rows, columns) {
    rows = Math.min(Math.max(rows, 1), this.maxRows);
    columns = Math.min(Math.max(columns, 1), this.maxColumns);
    if (rows === this.rows && columns === this.columns) return;
    this.rows = rows;
    this.columns = columns;
    const {
      maxColumns
    } = this;
    this.cells.forEach((cell, i) => {
      const active = Math.floor(i / maxColumns) < rows && i % maxColumns < columns;
      cell.classList.toggle('qlbt-toolbar-picker-cell-active', active);
    });
    this.label.textContent = `${rows} \u00d7 ${columns}`;
  }
  insert(rows, columns) {
    this.close();
    this.tableModule.insertTable(rows, columns);
  }
  handleDocumentMouseDown(evt) {
    if (this.picker.contains(evt.target) || this.button.contains(evt.target)) return;
    this.close();
  }
  handleKeyDown(evt) {
    const moves = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1]
    };
    if (moves[evt.key]) {
      const [dr, dc] = moves[evt.key];
      this.select(this.rows + dr, this.columns + dc);
    } else if (evt.key === 'Enter') {
      this.insert(this.rows, this.columns);
    } else if (evt.key === 'Escape') {
      this.close();
    } else {
      return;
    }
    evt.preventDefault();
    evt.stopPropagation();
  }
  destroy() {
    this.close();
    // The toolbar keeps its click listener, so leave a no-op handler behind.
    if (this.toolbar) this.toolbar.addHandler(TOOLBAR_FORMAT, () => {});
  }
}
// CONCATENATED MODULE: ./src/utils/node-matchers.js




// The 'table-cell-line' value of a pasted cell line. A list item in the cell
// (a pasted <li>, or a copied cell line with data-list) keeps its list type
// inside the value: a separate 'list' attribute would turn the line into
// Quill's list item and split the table.
function cellLineValue(attributes, value) {
  const list = cellListOf(attributes);
  return list ? Object.assign({}, value, {
    list
  }) : value;
}
const Delta = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import('delta');

// Returns the 1-based row and cell position of a <td>/<th> inside its table.
// The clipboard matchers run once per cell, so this must not scan the table:
// the native rowIndex/cellIndex properties are O(1) and only count rows and
// cells of the cell's own table (not nested tables). cellIndex counts <td>
// and <th> together, so mixed header/data rows get distinct cell ids.
function getCellPosition(node) {
  const row = node.parentNode;
  let rowIndex = row && typeof row.rowIndex === 'number' ? row.rowIndex : -1;
  let cellIndex = typeof node.cellIndex === 'number' ? node.cellIndex : -1;

  // Malformed markup (e.g. a <tr> outside a table section): fall back to the
  // position among siblings, which is cheap and stays within one parent.
  if (rowIndex < 0 && row && row.parentNode) {
    rowIndex = Array.prototype.indexOf.call(row.parentNode.children, row);
  }
  if (cellIndex < 0 && row) {
    cellIndex = Array.prototype.indexOf.call(row.children, node);
  }
  return {
    rowId: rowIndex + 1,
    cellId: cellIndex + 1
  };
}

// rebuild delta
function matchTableCell(node, delta, scroll) {
  const {
    rowId,
    cellId
  } = getCellPosition(node);
  const colspan = node.getAttribute('colspan') || false;
  const rowspan = node.getAttribute('rowspan') || false;
  const cellBg = node.getAttribute('data-cell-bg') || node.style.backgroundColor; // The td from external table has no 'data-cell-bg' 

  // bugfix: empty table cells copied from other place will be removed unexpectedly
  if (delta.length() === 0) {
    delta = new Delta().insert('\n', {
      'table-cell-line': {
        row: rowId,
        cell: cellId,
        rowspan,
        colspan
      }
    });
    return delta;
  }
  delta = delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string') {
      const lines = [];
      let insertStr = op.insert;
      let start = 0;
      for (let i = 0; i < op.insert.length; i++) {
        if (insertStr.charAt(i) === '\n') {
          if (i === 0) {
            lines.push('\n');
          } else {
            lines.push(insertStr.substring(start, i));
            lines.push('\n');
          }
          start = i + 1;
        }
      }
      const tailStr = insertStr.substring(start);
      if (tailStr) lines.push(tailStr);
      lines.forEach(text => {
        text === '\n' ? newDelta.insert('\n', op.attributes) : newDelta.insert(text, _omit(op.attributes, ['table', 'table-cell-line']));
      });
    } else {
      newDelta.insert(op.insert, op.attributes);
    }
    return newDelta;
  }, new Delta());
  return delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string' && op.insert.startsWith('\n')) {
      newDelta.insert(op.insert, Object.assign({}, Object.assign({}, {
        row: rowId
      }, op.attributes.table), {
        'table-cell-line': cellLineValue(op.attributes, {
          row: rowId,
          cell: cellId,
          rowspan,
          colspan,
          'cell-bg': cellBg
        })
      }, _omit(op.attributes, ['table', 'table-cell-line', 'list'])));
    } else {
      // bugfix: remove background attr from the delta of table cell
      //         to prevent unexcepted background attr append.
      if (op.attributes && op.attributes.background && op.attributes.background === convertToHex(cellBg)) {
        newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, ['table', 'table-cell-line', 'background'])));
      } else {
        newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, ['table', 'table-cell-line'])));
      }
    }
    return newDelta;
  }, new Delta());
}

// replace th tag with td tag
function matchTableHeader(node, delta, scroll) {
  const {
    rowId,
    cellId
  } = getCellPosition(node);
  const colspan = node.getAttribute('colspan') || false;
  const rowspan = node.getAttribute('rowspan') || false;

  // bugfix: empty table cells copied from other place will be removed unexpectedly
  if (delta.length() === 0) {
    delta = new Delta().insert('\n', {
      'table-cell-line': {
        row: rowId,
        cell: cellId,
        rowspan,
        colspan
      }
    });
    return delta;
  }
  delta = delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string') {
      const lines = [];
      let insertStr = op.insert;
      let start = 0;
      for (let i = 0; i < op.insert.length; i++) {
        if (insertStr.charAt(i) === '\n') {
          if (i === 0) {
            lines.push('\n');
          } else {
            lines.push(insertStr.substring(start, i));
            lines.push('\n');
          }
          start = i + 1;
        }
      }
      const tailStr = insertStr.substring(start);
      if (tailStr) lines.push(tailStr);

      // bugfix: no '\n' in op.insert, push a '\n' to lines
      if (lines.indexOf('\n') < 0) {
        lines.push('\n');
      }
      lines.forEach(text => {
        text === '\n' ? newDelta.insert('\n', {
          'table-cell-line': cellLineValue(op.attributes, {
            row: rowId,
            cell: cellId,
            rowspan,
            colspan
          })
        }) : newDelta.insert(text, op.attributes);
      });
    } else {
      newDelta.insert(op.insert, op.attributes);
    }
    return newDelta;
  }, new Delta());
  return delta.reduce((newDelta, op) => {
    if (op.insert && typeof op.insert === 'string' && op.insert.startsWith('\n')) {
      newDelta.insert(op.insert, {
        'table-cell-line': cellLineValue(op.attributes, {
          row: rowId,
          cell: cellId,
          rowspan,
          colspan
        })
      });
    } else {
      newDelta.insert(op.insert, Object.assign({}, _omit(op.attributes, ['table', 'table-cell-line'])));
    }
    return newDelta;
  }, new Delta());
}

// supplement colgroup and col
function matchTable(node, delta, scroll) {
  let newColDelta = new Delta();
  const topRow = node.querySelector('tr');

  // bugfix: empty table will return empty delta
  if (topRow === null) return newColDelta;
  const cellsInTopRow = Array.from(topRow.querySelectorAll('td')).concat(Array.from(topRow.querySelectorAll('th')));
  const maxCellsNumber = cellsInTopRow.reduce((sum, cell) => {
    const cellColspan = cell.getAttribute('colspan') || 1;
    sum = sum + parseInt(cellColspan, 10);
    return sum;
  }, 0);
  const colsNumber = node.querySelectorAll('col').length;

  // issue #2
  // bugfix: the table copied from Excel had some default col tags missing
  //         add missing col tags
  if (colsNumber === maxCellsNumber) {
    return delta;
  } else {
    // issue #2: tables from Word/Outlook have no <col> tags but carry their
    //          widths on the cells, so read them instead of using the default
    const colWidths = getColumnWidthsFromCells(node, maxCellsNumber);
    const {
      defaultColumnWidth
    } = getTableOptions(scroll);
    for (let i = colsNumber; i < maxCellsNumber; i++) {
      newColDelta.insert('\n', {
        'table-col': {
          width: colWidths[i] || defaultColumnWidth
        }
      });
    }
    if (colsNumber === 0) return newColDelta.concat(delta);
    let lastNumber = 0;
    return delta.reduce((finalDelta, op) => {
      finalDelta.insert(op.insert, op.attributes);
      if (op.attributes && op.attributes['table-col']) {
        lastNumber += op.insert.length;
        if (lastNumber === colsNumber) {
          finalDelta = finalDelta.concat(newColDelta);
        }
      }
      return finalDelta;
    }, new Delta());
  }
}
const LENGTH_TO_PX = {
  px: 1,
  pt: 96 / 72,
  pc: 16,
  in: 96,
  cm: 96 / 2.54,
  mm: 96 / 25.4
};

// "225.0pt" -> 300, "120" -> 120, "50%" -> "50%"; anything else -> null
function parseLength(value) {
  if (value == null) return null;
  const match = String(value).trim().match(/^(\d*\.?\d+)\s*(px|pt|pc|in|cm|mm|%)?$/i);
  if (!match) return null;
  const number = parseFloat(match[1]);
  if (!(number > 0)) return null;
  const unit = (match[2] || 'px').toLowerCase();
  if (unit === '%') return `${number}%`;
  return Math.round(number * LENGTH_TO_PX[unit]);
}

// CSS width wins over the legacy width attribute, as in the browser
function getCellWidth(cell) {
  return parseLength(cell.style && cell.style.width) || parseLength(cell.getAttribute('width'));
}
function splitWidth(width, parts) {
  if (width == null || parts <= 1) return width;
  return typeof width === 'string' ? `${(parseFloat(width) / parts).toFixed(2)}%` : Math.round(width / parts);
}

// Column widths of a pasted table, taken from its cells. Uses the first row
// that has one unmerged cell per column; otherwise splits the widths of the
// top row's merged cells evenly. Unknown widths are left undefined.
function getColumnWidthsFromCells(table, columnsNumber) {
  const rows = table.rows ? Array.from(table.rows) : Array.from(table.querySelectorAll('tr'));
  const cellsOf = row => Array.from(row.children).filter(cell => {
    return cell.tagName === 'TD' || cell.tagName === 'TH';
  });
  const simpleRow = rows.find(row => {
    const cells = cellsOf(row);
    return cells.length === columnsNumber && cells.every(cell => parseInt(cell.getAttribute('colspan') || 1, 10) === 1) && cells.some(cell => getCellWidth(cell) != null);
  });
  if (simpleRow) return cellsOf(simpleRow).map(getCellWidth);
  const widths = [];
  if (rows.length === 0) return widths;
  cellsOf(rows[0]).forEach(cell => {
    const colspan = parseInt(cell.getAttribute('colspan') || 1, 10) || 1;
    const width = splitWidth(getCellWidth(cell), colspan);
    for (let i = 0; i < colspan; i++) widths.push(width);
  });
  return widths;
}
// CONCATENATED MODULE: ./src/utils/column-index.js
/**
 * Column indexes from the table structure instead of pixel geometry.
 *
 * Looking up a column by comparing the selection edge with the column tool
 * cells breaks as soon as the tool cells and the table cells drift apart by
 * more than ERROR_LIMIT pixels (which happens after inserting a column), and
 * then insertColumnRight throws "Cannot read properties of undefined
 * (reading 'next')" (upstream issue #9).
 */

/**
 * Map every TableCell blot of a table to the column range it covers,
 * taking rowspan and colspan of earlier cells into account.
 * @param  {TableContainer} tableContainer
 * @return {Map<TableCell, {start: number, end: number}>}
 */
function getCellColumnRanges(tableContainer) {
  const ranges = new Map();
  const occupied = [];
  tableContainer.rows().forEach((row, rowIndex) => {
    const taken = occupied[rowIndex] || (occupied[rowIndex] = new Set());
    let col = 0;
    row.children.forEach(cell => {
      while (taken.has(col)) col += 1;
      const formats = cell.formats();
      const rowspan = parseInt(formats.rowspan, 10) || 1;
      const colspan = parseInt(formats.colspan, 10) || 1;
      for (let r = 0; r < rowspan; r += 1) {
        const set = occupied[rowIndex + r] || (occupied[rowIndex + r] = new Set());
        for (let c = 0; c < colspan; c += 1) set.add(col + c);
      }
      ranges.set(cell, {
        start: col,
        end: col + colspan - 1
      });
      col += colspan;
    });
  });
  return ranges;
}

/**
 * Column range [start, end] covered by the given cells, or null if no cell
 * belongs to the table.
 * @param  {TableContainer} tableContainer
 * @param  {TableCell[]} cells
 * @return {{start: number, end: number} | null}
 */
function getSelectedColumnRange(tableContainer, cells) {
  const ranges = getCellColumnRanges(tableContainer);
  const colCount = tableContainer.colGroup().children.length;
  let start = Infinity;
  let end = -Infinity;
  cells.forEach(cell => {
    const range = ranges.get(cell);
    if (!range) return;
    start = Math.min(start, range.start);
    end = Math.max(end, range.end);
  });
  if (start === Infinity) return null;
  return {
    start: Math.min(start, colCount - 1),
    end: Math.min(end, colCount - 1)
  };
}
// CONCATENATED MODULE: ./src/utils/cell-paste.js


const cell_paste_Delta = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import('delta');

// Block-level attributes that must not reach the text of a table cell line.
const BLOCK_ATTRIBUTES = ['table', 'row', 'table-col', 'table-cell-line', 'list', 'blockquote', 'code-block', 'header', 'indent', 'align', 'direction'];

// Block attributes a pasted line keeps when it becomes a cell line (they are
// class/style attributors, so the cell line can hold them).
const LINE_ATTRIBUTES = ['indent', 'align', 'direction'];
function inlineAttributes(attributes) {
  if (!attributes) return undefined;
  const result = {};
  Object.keys(attributes).forEach(key => {
    if (BLOCK_ATTRIBUTES.indexOf(key) === -1) result[key] = attributes[key];
  });
  return Object.keys(result).length > 0 ? result : undefined;
}
function lineAttributes(attributes, cellLineFormat) {
  const cellLine = Object.assign({}, cellLineFormat);
  // A pasted list item keeps its list type; any other pasted line takes the
  // list type of the line it is pasted into, like typing there would.
  const list = cellListOf(attributes) || cellListOf({
    'table-cell-line': cellLineFormat
  });
  if (list) {
    cellLine.list = list;
  } else {
    delete cellLine.list;
  }
  const result = {
    'table-cell-line': cellLine
  };
  if (attributes) {
    LINE_ATTRIBUTES.forEach(key => {
      if (attributes[key] != null) result[key] = attributes[key];
    });
  }
  return result;
}

/**
 * Turn pasted content into lines of the table cell it is pasted into.
 *
 * Without this every pasted line break kept its own block format (a plain
 * paragraph, a list item, a quote, or another table's cell) and split the
 * table in two (#13). Inline formats such as bold or links are kept, and so
 * are list types, indents and alignment, which a cell line can show.
 *
 * @param  {Delta}  delta           converted clipboard content
 * @param  {Object} cellLineFormat  the 'table-cell-line' format of the target line
 * @return {Delta}
 */
function toCellLines(delta, cellLineFormat) {
  const result = new cell_paste_Delta();
  delta.ops.forEach(op => {
    if (typeof op.insert !== 'string') {
      result.insert(op.insert, inlineAttributes(op.attributes));
      return;
    }
    const parts = op.insert.split('\n');
    parts.forEach((text, i) => {
      if (text) result.insert(text, inlineAttributes(op.attributes));
      if (i < parts.length - 1) {
        result.insert('\n', lineAttributes(op.attributes, cellLineFormat));
      }
    });
  });
  return result;
}
// CONCATENATED MODULE: ./src/quill-better-table-plus.js






// import table node matchers






const Module = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import('core/module');
const quill_better_table_plus_Delta = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.import('delta');
class quill_better_table_plus_BetterTablePlus extends Module {
  static register() {
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableCol, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableColGroup, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(table_TableCellLine, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableCell, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableRow, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableBody, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(table_TableContainer, true);
    external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.register(TableViewWrapper, true);
    // register customized Header，overwriting quill built-in Header
    // Quill.register('formats/header', Header, true);
  }
  constructor(quill, options) {
    super(quill, options);
    this.handleRootScroll = this.handleRootScroll.bind(this);
    this.handleWrapperScroll = this.handleWrapperScroll.bind(this);

    // defaultColumnWidth / fullWidth, read by the table blots and matchers
    setTableOptions(quill.scroll, options);
    // lets a table blot drop the tools when it is removed from the editor
    setTableModule(quill.scroll, this);

    // handle click on quill-better-table
    this.handleRootClick = evt => {
      // bugfix: evt.path is undefined in Safari, FF, Micro Edge
      const path = getEventComposedPath(evt);
      if (!path || path.length <= 0) return;
      const tableNode = path.filter(node => {
        return node.tagName && node.tagName.toUpperCase() === 'TABLE' && node.classList.contains('quill-better-table');
      })[0];
      if (tableNode) {
        // current table clicked
        if (this.table === tableNode) return;
        // other table clicked
        if (this.table) this.hideTableTools();
        this.showTableTools(tableNode, quill, options);
      } else if (this.table) {
        // other clicked
        this.hideTableTools();
      }
    };
    this.quill.root.addEventListener('click', this.handleRootClick, false);

    // handle right click on quill-better-table
    this.handleRootContextMenu = evt => {
      if (!this.table) return true;

      // bugfix: evt.path is undefined in Safari, FF, Micro Edge
      const path = getEventComposedPath(evt);
      if (!path || path.length <= 0) return;
      const tableNode = path.filter(node => {
        return node.tagName && node.tagName.toUpperCase() === 'TABLE' && node.classList.contains('quill-better-table');
      })[0];
      const rowNode = path.filter(node => {
        return node.tagName && node.tagName.toUpperCase() === 'TR' && node.getAttribute('data-row');
      })[0];
      const cellNode = path.filter(node => {
        return node.tagName && node.tagName.toUpperCase() === 'TD' && node.getAttribute('data-row');
      })[0];

      // Right click outside a table cell: keep the browser's own context menu
      // and don't touch the table selection (cellNode would be undefined).
      if (!tableNode || !cellNode) return;
      evt.preventDefault();

      // Right click in a different table: move the table tools there first.
      if (tableNode !== this.table) {
        this.hideTableTools();
        this.showTableTools(tableNode, quill, options);
      }
      let isTargetCellSelected = this.tableSelection.selectedTds.map(tableCell => tableCell.domNode).includes(cellNode);
      if (this.tableSelection.selectedTds.length <= 0 || !isTargetCellSelected) {
        this.tableSelection.setSelection(cellNode.getBoundingClientRect(), cellNode.getBoundingClientRect());
      }
      if (this.tableOperationMenu) this.tableOperationMenu = this.tableOperationMenu.destroy();
      this.tableOperationMenu = new table_operation_menu_TableOperationMenu({
        table: tableNode,
        row: rowNode,
        cell: cellNode,
        left: evt.pageX,
        top: evt.pageY
      }, quill, options.operationMenu);
    };
    this.quill.root.addEventListener('contextmenu', this.handleRootContextMenu, false);

    // add keyboard binding：Backspace
    // prevent user hits backspace to delete table cell
    // Modifier keys are set to null so Shift/Ctrl/Alt/Meta + Backspace are
    // guarded too; otherwise Quill's catch-all Backspace binding merges the
    // line after the table into the last cell.
    quill.keyboard.addBinding({
      key: 'Backspace',
      shiftKey: null,
      ctrlKey: null,
      altKey: null,
      metaKey: null
    }, {
      collapsed: true
    }, function (range, context) {
      // Only the start of a line can merge into a table cell above it.
      // Quill already passes the current line, so look up only the previous.
      if (context.offset !== 0 || range.index === 0) return true;
      const line = context.line;
      if (line && line.statics.blotName === 'table-cell-line') return true;
      const [prev] = this.quill.getLine(range.index - 1);
      return !(prev != null && prev.statics.blotName === 'table-cell-line');
    });
    // since only one matched bindings callback will excute.
    // expected my binding callback excute first
    // Move it to the front without dropping any existing Backspace binding.
    const backspaceBindings = quill.keyboard.bindings.Backspace;
    backspaceBindings.unshift(backspaceBindings.pop());

    // add Matchers to match and render quill-better-table for initialization
    // or pasting
    quill.clipboard.addMatcher('td', matchTableCell);
    quill.clipboard.addMatcher('th', matchTableHeader);
    quill.clipboard.addMatcher('table', matchTable);
    // quill.clipboard.addMatcher('h1, h2, h3, h4, h5, h6', matchHeader)

    // remove matcher for tr tag
    quill.clipboard.matchers = quill.clipboard.matchers.filter(matcher => {
      return matcher[0] !== 'tr';
    });

    // A list in a table cell is kept in the cell line's value (see
    // TableCellLine.format). Report it as 'list' as well, as Quill does for
    // any other line, so the toolbar shows the list buttons as active and
    // Quill's own list bindings (Enter on an empty item, Backspace at the
    // start of one, Tab to indent) work in cells too.
    const getFormat = quill.getFormat.bind(quill);
    quill.getFormat = (...args) => withCellList(getFormat(...args));

    // Content pasted into a table cell becomes lines of that cell, so quotes
    // or several paragraphs don't split the table (#13), and pasted list
    // items become list items of the cell. Quill passes
    // the formats at the paste position to convert() only for user pastes.
    const clipboard = quill.clipboard;
    const convert = clipboard.convert.bind(clipboard);
    clipboard.convert = (data, formats = {}) => {
      const cellLineFormat = formats[table_TableCellLine.blotName];
      if (!cellLineFormat) return convert(data, formats);
      const rest = Object.assign({}, formats);
      delete rest[table_TableCellLine.blotName];
      return toCellLines(convert(data, rest), cellLineFormat);
    };
    // dangerouslyPasteHTML(index, html) converts without formats, so handle
    // a paste into a cell here too.
    const dangerouslyPasteHTML = clipboard.dangerouslyPasteHTML.bind(clipboard);
    clipboard.dangerouslyPasteHTML = (index, html, source) => {
      if (typeof index === 'number') {
        const cellLineFormat = quill.getFormat(index, 0)[table_TableCellLine.blotName];
        if (cellLineFormat) {
          const paste = toCellLines(convert({
            html,
            text: ''
          }), cellLineFormat);
          quill.updateContents(new quill_better_table_plus_Delta().retain(index).concat(paste), source || external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.API);
          quill.setSelection(index + paste.length(), external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
          return;
        }
      }
      dangerouslyPasteHTML(index, html, source);
    };

    // Opt-in rows x columns grid on a toolbar button
    if (options.toolbarPicker) {
      this.toolbarPicker = new TableToolbarPicker(quill, this, options.toolbarPicker);
    }
  }
  getTable(range = this.quill.getSelection()) {
    if (range == null) return [null, null, null, -1];
    const [cellLine, offset] = this.quill.getLine(range.index);
    if (cellLine == null || cellLine.statics.blotName !== table_TableCellLine.blotName) {
      return [null, null, null, -1];
    }
    const cell = cellLine.tableCell();
    const row = cell.row();
    const table = row.table();
    return [table, row, cell, offset];
  }
  insertTable(rows, columns) {
    const range = this.quill.getSelection(true);
    if (range == null) return;
    let currentBlot = this.quill.getLeaf(range.index)[0];
    if (isInTableCell(currentBlot)) {
      // eslint-disable-next-line no-console
      console.warn(`Can not insert table into a table cell.`);
      return;
    }
    let delta = new quill_better_table_plus_Delta().retain(range.index);
    delta.insert('\n');
    // insert table column
    const {
      defaultColumnWidth
    } = getTableOptions(this.quill.scroll);
    delta = new Array(columns).fill('\n').reduce((memo, text) => {
      memo.insert(text, {
        'table-col': {
          width: defaultColumnWidth
        }
      });
      return memo;
    }, delta);
    // insert table cell line with empty line
    delta = new Array(rows).fill(0).reduce(memo => {
      let tableRowId = table_rowId();
      return new Array(columns).fill('\n').reduce((memo, text) => {
        memo.insert(text, {
          'table-cell-line': {
            row: tableRowId,
            cell: table_cellId()
          }
        });
        return memo;
      }, memo);
    }, delta);
    this.quill.updateContents(delta, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    this.quill.setSelection(range.index + columns + 1, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.API);
  }

  // The API methods below work on the selected cells. A single click into
  // a table selects nothing (the selection tool only exists after that first
  // click), typing clears the selection, and the cursor can move by keyboard
  // or code. So, before each operation, select the cell the cursor is in when
  // it is not part of the current selection, showing the table tools on its
  // table first if needed. Returns false when there is nothing to work on.
  prepareSelection({
    needCells = true
  } = {}) {
    const quill = this.quill;
    const range = quill.getSelection() || quill.selection && (quill.selection.lastRange || quill.selection.savedRange);
    const [table,, cell] = this.getTable(range);
    if (table && cell) {
      if (this.table !== table.domNode) {
        if (this.table) this.hideTableTools();
        this.showTableTools(table.domNode, quill, this.options);
      }
      const selectedTds = this.tableSelection.selectedTds;
      // keep a selection of several cells made by dragging; otherwise
      // follow the cursor
      if (selectedTds.length <= 1 && !selectedTds.includes(cell)) {
        const rect = cell.domNode.getBoundingClientRect();
        this.tableSelection.setSelection(rect, rect);
      }
    }
    if (!this.table || needCells && (!this.tableSelection || this.tableSelection.selectedTds.length === 0)) {
      // eslint-disable-next-line no-console
      console.warn('better-table-plus: put the cursor in a table cell or select cells first.');
      return false;
    }
    return true;
  }
  tableInsertColumn(columnType) {
    if (!this.prepareSelection()) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const tableSelection = this.tableSelection;
    const tableColumnTool = this.columnTool;
    const isRight = columnType === "right";

    // Resolve the column from the table structure, not from column tool
    // geometry, which drifts after inserts and made "insert right" throw (#9).
    const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
    if (range == null) return;
    const colIndex = isRight ? range.end : range.start;
    const newColumn = tableContainer.insertColumn(tableSelection.boundary, colIndex, isRight, tableSelection.quill.root.parentNode);
    tableColumnTool.updateToolCells();
    tableSelection.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    tableSelection.quill.setSelection(tableSelection.quill.getIndex(newColumn[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
    tableSelection.setSelection(newColumn[0].domNode.getBoundingClientRect(), newColumn[0].domNode.getBoundingClientRect());
  }
  insertColumnLeft() {
    this.tableInsertColumn("left");
  }
  insertColumnRight() {
    this.tableInsertColumn("right");
  }
  tableInsertRow(rowType) {
    if (!this.prepareSelection()) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const tableSelection = this.tableSelection;
    const affectedCells = tableContainer.insertRow(tableSelection.boundary, rowType === "below", tableSelection.quill.root.parentNode);
    tableSelection.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    tableSelection.quill.setSelection(tableSelection.quill.getIndex(affectedCells[0]), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
    tableSelection.setSelection(affectedCells[0].domNode.getBoundingClientRect(), affectedCells[0].domNode.getBoundingClientRect());
  }
  insertRowAbove() {
    this.tableInsertRow("above");
  }
  insertRowBelow() {
    this.tableInsertRow("below");
  }
  deleteRow() {
    if (!this.prepareSelection()) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const tableSelection = this.tableSelection;
    tableContainer.deleteRow(tableSelection.boundary, tableSelection.quill.root.parentNode);
    tableSelection.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    tableSelection.clearSelection();
  }
  deleteColumn() {
    if (!this.prepareSelection()) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const tableSelection = this.tableSelection;
    const tableColumnTool = this.columnTool;
    const range = getSelectedColumnRange(tableContainer, tableSelection.selectedTds);
    if (range == null) return;
    const colIndexes = [];
    for (let i = range.start; i <= range.end; i += 1) colIndexes.push(i);
    let isDeleteTable = tableContainer.deleteColumns(tableSelection.boundary, colIndexes, tableSelection.quill.root.parentNode);
    if (!isDeleteTable) {
      tableColumnTool.updateToolCells();
      tableSelection.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      tableSelection.clearSelection();
    }
  }
  deleteTable() {
    if (!this.prepareSelection({
      needCells: false
    })) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    tableContainer.tableDestroy();
  }

  // Merge the selected cells into one. Used by the operation menu too.
  mergeCells() {
    if (this.prepareSelection()) this.mergeSelectedCells();
  }

  // mergeCells without the cursor check; the operation menu has already
  // selected the right-clicked cells.
  mergeSelectedCells() {
    const quill = this.quill;
    const tableSelection = this.tableSelection;
    const {
      boundary,
      selectedTds
    } = tableSelection;
    if (selectedTds.length < 2) return;
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    const editorWrapper = quill.root.parentNode;
    // measure rows and column tool cells in one pass before mutating
    const rows = tableContainer.rows();
    const rowRects = measureRelativeRects(rows, editorWrapper);
    const colToolCells = this.columnTool.colToolCells();
    const colToolCellRects = measureRelativeRects(colToolCells, editorWrapper, cell => cell);

    // rowspan of the merged cell = number of selected rows
    const rowspan = rows.reduce((sum, row) => {
      const rect = rowRects.get(row);
      return rect.y > boundary.y - ERROR_LIMIT && rect.y + rect.height < boundary.y + boundary.height + ERROR_LIMIT ? sum + 1 : sum;
    }, 0);
    // colspan of the merged cell = number of selected columns
    const colspan = colToolCells.reduce((sum, cell) => {
      const rect = colToolCellRects.get(cell);
      return rect.x > boundary.x - ERROR_LIMIT && rect.x + rect.width < boundary.x + boundary.width + ERROR_LIMIT ? sum + 1 : sum;
    }, 0);
    const mergedCell = tableContainer.mergeCells(boundary, selectedTds, rowspan, colspan, editorWrapper);
    quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    const rect = mergedCell.domNode.getBoundingClientRect();
    tableSelection.setSelection(rect, rect);
  }

  // Split the selected merged cells back into single cells.
  unmergeCells() {
    if (this.prepareSelection()) this.unmergeSelectedCells();
  }
  unmergeSelectedCells() {
    const tableContainer = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.find(this.table);
    tableContainer.unmergeCells(this.tableSelection.selectedTds, this.quill.root.parentNode);
    this.quill.update(external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
    this.tableSelection.clearSelection();
  }
  showTableTools(table, quill, options) {
    this.table = table;
    this.columnTool = new table_column_tool_TableColumnTool(table, quill, options);
    this.tableSelection = new table_selection_TableSelection(table, quill, options);
    this.rootScroll = {
      left: quill.root.scrollLeft,
      top: quill.root.scrollTop
    };
    this.quill.root.addEventListener('scroll', this.handleRootScroll, {
      passive: true
    });
    // Only the shown table's wrapper needs a scroll listener; the other
    // tables have no tools to move.
    this.tableWrapper = table.parentNode;
    this.tableWrapper.addEventListener('scroll', this.handleWrapperScroll, {
      passive: true
    });
  }

  // The table's own horizontal scroll. The column tool follows at once (one
  // cheap write); the selection lines are moved once per frame.
  handleWrapperScroll(evt) {
    if (this.columnTool) {
      this.columnTool.domNode.scrollLeft = evt.target.scrollLeft;
    }
    if (this.wrapperScrollFrame) return;
    this.wrapperScrollFrame = requestAnimationFrame(() => {
      this.wrapperScrollFrame = null;
      const tableSelection = this.tableSelection;
      if (tableSelection && tableSelection.selectedTds.length > 0) {
        tableSelection.repositionHelpLines();
      }
    });
  }

  // Keep the column tool and selection lines on the table while the editor
  // itself scrolls (#10). The selection boundary is refreshed too, because
  // row/column operations compare it with the cells' current positions.
  handleRootScroll() {
    if (this.scrollFrame) return;
    this.scrollFrame = requestAnimationFrame(() => {
      this.scrollFrame = null;
      if (!this.table) return;
      const root = this.quill.root;
      const dx = root.scrollLeft - this.rootScroll.left;
      const dy = root.scrollTop - this.rootScroll.top;
      this.rootScroll = {
        left: root.scrollLeft,
        top: root.scrollTop
      };
      this.columnTool && this.columnTool.updatePosition();
      const tableSelection = this.tableSelection;
      if (tableSelection && tableSelection.selectedTds.length > 0) {
        const b = tableSelection.boundary;
        b.x -= dx;
        b.x1 -= dx;
        b.y -= dy;
        b.y1 -= dy;
        tableSelection.repositionHelpLines();
      }
    });
  }

  // Called by TableContainer when its blot leaves the editor (undo, delete,
  // setContents, even silent ones). The tools are otherwise only hidden on a
  // click, and would keep listening and pin the detached table.
  handleTableDetach(table) {
    if (this.table === table) this.hideTableTools();
  }

  // Quill has no module teardown; call this before dropping the editor.
  destroy() {
    this.hideTableTools();
    if (this.toolbarPicker) this.toolbarPicker = this.toolbarPicker.destroy();
    setTableModule(this.quill.scroll, null);
    this.quill.root.removeEventListener('click', this.handleRootClick, false);
    this.quill.root.removeEventListener('contextmenu', this.handleRootContextMenu, false);
  }
  hideTableTools() {
    this.quill.root.removeEventListener('scroll', this.handleRootScroll, {
      passive: true
    });
    if (this.tableWrapper) {
      this.tableWrapper.removeEventListener('scroll', this.handleWrapperScroll, {
        passive: true
      });
      this.tableWrapper = null;
    }
    if (this.wrapperScrollFrame) {
      cancelAnimationFrame(this.wrapperScrollFrame);
      this.wrapperScrollFrame = null;
    }
    if (this.scrollFrame) {
      cancelAnimationFrame(this.scrollFrame);
      this.scrollFrame = null;
    }
    this.columnTool && this.columnTool.destroy();
    this.tableSelection && this.tableSelection.destroy();
    this.tableOperationMenu && this.tableOperationMenu.destroy();
    this.columnTool = null;
    this.tableSelection = null;
    this.tableOperationMenu = null;
    this.table = null;
  }
}
quill_better_table_plus_BetterTablePlus.keyboardBindings = {
  'table-cell-line backspace': {
    key: 'Backspace',
    format: ['table-cell-line'],
    collapsed: true,
    offset: 0,
    handler(range, context) {
      const [line, offset] = this.quill.getLine(range.index);
      return !(!line.prev || line.prev.statics.blotName !== 'table-cell-line');
    }
  },
  'table-cell-line delete': {
    key: 'Delete',
    format: ['table-cell-line'],
    collapsed: true,
    suffix: /^$/,
    handler() {}
  },
  'table-cell-line enter': {
    key: 'Enter',
    shiftKey: null,
    format: ['table-cell-line'],
    handler(range, context) {
      // bugfix: a unexpected new line inserted when user compositionend with hitting Enter
      if (this.quill.selection && this.quill.selection.composing) return;
      const Scope = external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.imports.parchment.Scope;
      if (range.length > 0) {
        this.quill.scroll.deleteAt(range.index, range.length); // So we do not trigger text-change
      }
      const lineFormats = Object.keys(context.format).reduce((formats, format) => {
        if (this.quill.scroll.query(format, Scope.BLOCK) && !Array.isArray(context.format[format])) {
          formats[format] = context.format[format];
        }
        return formats;
      }, {});
      // insert new cellLine with lineFormats
      this.quill.insertText(range.index, '\n', lineFormats['table-cell-line'], external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      // Earlier scroll.deleteAt might have messed up our selection,
      // so insertText's built in selection preservation is not reliable
      this.quill.setSelection(range.index + 1, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.SILENT);
      this.quill.focus();
      Object.keys(context.format).forEach(name => {
        if (lineFormats[name] != null) return;
        if (Array.isArray(context.format[name])) return;
        if (name === 'link') return;
        this.quill.format(name, context.format[name], external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      });
    }
  },
  'table-cell-line up': makeTableArrowHandler(true),
  'table-cell-line down': makeTableArrowHandler(false),
  'down-to-table': {
    key: 'ArrowDown',
    collapsed: true,
    handler(range, context) {
      const target = context.line.next;
      if (target && target.statics.blotName === 'table-view') {
        const targetCell = target.table().rows()[0].children.head;
        const targetLine = targetCell.children.head;
        this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
        return false;
      }
      return true;
    }
  },
  'up-to-table': {
    key: 'ArrowUp',
    collapsed: true,
    handler(range, context) {
      const target = context.line.prev;
      if (target && target.statics.blotName === 'table-view') {
        const rows = target.table().rows();
        const targetCell = rows[rows.length - 1].children.head;
        const targetLine = targetCell.children.head;
        this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
        return false;
      }
      return true;
    }
  }
};
function makeTableArrowHandler(up) {
  return {
    key: up ? 'ArrowUp' : 'ArrowDown',
    collapsed: true,
    format: ['table-cell-line'],
    handler(range, context) {
      // TODO move to table module
      const key = up ? 'prev' : 'next';
      const targetLine = context.line[key];
      if (targetLine != null) return true;
      const cell = context.line.parent;
      const targetRow = cell.parent[key];
      if (targetRow != null && targetRow.statics.blotName === 'table-row') {
        let targetCell = targetRow.children.head;
        let totalColspanOfTargetCell = parseInt(targetCell.formats().colspan, 10);
        let cur = cell;
        let totalColspanOfCur = parseInt(cur.formats().colspan, 10);

        // get targetCell above current cell depends on colspan
        while (cur.prev != null) {
          cur = cur.prev;
          totalColspanOfCur += parseInt(cur.formats().colspan, 10);
        }
        while (targetCell.next != null && totalColspanOfTargetCell < totalColspanOfCur) {
          targetCell = targetCell.next;
          totalColspanOfTargetCell += parseInt(targetCell.formats().colspan, 10);
        }
        const index = targetCell.offset(this.quill.scroll);
        this.quill.setSelection(index, 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
      } else {
        const targetLine = cell.table().parent[key];
        if (targetLine != null) {
          if (up) {
            this.quill.setSelection(targetLine.offset(this.quill.scroll) + targetLine.length() - 1, 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
          } else {
            this.quill.setSelection(targetLine.offset(this.quill.scroll), 0, external_commonjs_quill_commonjs2_quill_amd_quill_root_Quill_default.a.sources.USER);
          }
        }
      }
      return false;
    }
  };
}

// Adds 'list' to formats from quill.getFormat() for cell lines that are list
// items. Like Quill's own combined formats, it is only set when every line
// has a list, and is an array when the lines differ.
function withCellList(formats) {
  const cellLine = formats && formats[table_TableCellLine.blotName];
  if (cellLine == null || formats.list != null) return formats;
  const lists = (Array.isArray(cellLine) ? cellLine : [cellLine]).map(value => {
    return value && typeof value === 'object' ? value.list : undefined;
  });
  if (lists.length === 0 || lists.some(list => !list)) return formats;
  const types = lists.filter((list, i) => lists.indexOf(list) === i);
  formats.list = types.length === 1 ? types[0] : types;
  return formats;
}
function isTableCell(blot) {
  return blot.statics.blotName === TableCell.blotName;
}
function isInTableCell(current) {
  return current && current.parent ? isTableCell(current.parent) ? true : isInTableCell(current.parent) : false;
}
/* harmony default export */ var quill_better_table_plus = __webpack_exports__["default"] = (quill_better_table_plus_BetterTablePlus);

/***/ })
/******/ ])["default"];
});