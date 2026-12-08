// SPDX-FileCopyrightText: 2023 Dirk van der Walt <dirkvanderwalt@gmail.com>
//
// SPDX-License-Identifier: GPL-3.0-or-later

Ext.define('RdMobile.util.Errors', {
    requires: ['Ext.Toast'],

    statics: {
        toForm: function(errors) {
            var values = {};

            if (Ext.isObject(errors)) {
                errors = errors.errors;
            };

            if (Ext.isArray(errors)) {
                errors.forEach(function(error) {
                    var name = error.id || error.field || error.path;
                    var value = error.msg || error.message;
                    if (name && value) {
                        values[name] = value;
                    }
                });
            } else {
                values = errors;
            }

            return values;
        },

        /**
         * Turn a server reply into a plain object. Accepts the decoded JSON a
         * formpanel submit hands to its callbacks, or a raw Ajax response
         * (HTTP errors, Ext.Ajax.request callbacks).
         */
        reply: function(result) {
            var reply = result;
            if (result && Ext.isDefined(result.responseText) && Ext.isDefined(result.status)) {
                reply = Ext.JSON.decode(result.responseText || 'null', true);
                if (!Ext.isObject(reply)) {
                    reply = {};
                }
                reply.httpStatus = result.status;
                if (result.status < 200 || result.status >= 300) {
                    reply.success = false;
                }
            }
            return Ext.isObject(reply) ? reply : {};
        },

        /**
         * The server sends field errors as {field: 'message'}; some
         * controllers nest them as {field: {rule: 'message'}}. Flatten to strings.
         */
        fieldErrors: function(reply) {
            var out = {}, has = false;
            if (Ext.isObject(reply.errors)) {
                Ext.Object.each(reply.errors, function(name, msg) {
                    if (Ext.isObject(msg)) {
                        msg = Ext.Object.getValues(msg)[0];
                    } else if (Ext.isArray(msg)) {
                        msg = msg[0];
                    }
                    if (Ext.isString(msg) && Ext.String.trim(msg) !== '') {
                        out[name] = Ext.String.trim(msg);
                        has = true;
                    }
                });
            }
            return has ? out : null;
        },

        message: function(reply, fallback) {
            var msg = reply.message;
            if (reply.httpStatus === 0) {
                return 'Could not reach the server';
            }
            if (reply.httpStatus && (reply.httpStatus < 200 || reply.httpStatus >= 300)) {
                return (fallback || 'Request failed') + ' (' +
                    (Ext.isString(msg) && msg !== '' ? msg : 'HTTP ' + reply.httpStatus) + ')';
            }
            if (Ext.isString(msg) && Ext.String.trim(msg) !== '') {
                return Ext.String.trim(msg);
            }
            return fallback || 'Something went wrong';
        },

        // Server messages may carry <br>; keep the line breaks, drop other markup.
        toast: function(msg) {
            var lines = String(msg).split(/<br\s*\/?>/i).map(function(l) {
                return Ext.String.htmlEncode(Ext.String.trim(l.replace(/<[^>]*>/g, '')));
            }).filter(function(l) { return l !== ''; });
            Ext.toast(lines.join('<br>'), 4000);
        },

        /**
         * failure callback of formpanel.submit(): show the server's field
         * errors on the form and a toast with its message. The form stays open.
         */
        formFailure: function(form, result, fallback) {
            var reply   = this.reply(result),
                errors  = this.fieldErrors(reply),
                msg     = this.message(reply, fallback || 'Could not save'),
                shown   = false;

            if (errors && form && form.setErrors) {
                form.setErrors(errors);
                Ext.Object.each(errors, function(name) {
                    var f = form.lookupName ? form.lookupName(name) : null;
                    if (f && (!Ext.isArray(f) || f.length)) {
                        shown = true;
                    }
                });
                // No visible field for the error: put its text in the toast.
                if (!shown) {
                    msg = Ext.Object.getValues(errors)[0];
                }
            }
            this.toast(msg);
        },

        /**
         * For Ext.Ajax.request callbacks (deletes, loads). Toasts and returns
         * true when the request failed at HTTP level or replied success:false.
         */
        ajaxFailed: function(response, fallback) {
            var reply = this.reply(response);
            if (reply.success === false) {
                var errors = this.fieldErrors(reply);
                this.toast(errors && !reply.message ? Ext.Object.getValues(errors)[0] : this.message(reply, fallback));
                return true;
            }
            return false;
        },

        process: function(error, form) {
            if (!error) {
                return false;
            }

            if (Ext.isFunction(error.hasException)) {
                // The given error is an Ext.data.operation.Operation
                if (!error.hasException()) {
                    return false;
                }

                error = error.getError() || 'An unknown error has occurred';
            }

            if (Ext.isObject(error)) {
                if (error.code === -32096) {    // READONLY_SESSION
                    // The session is read-only (demo version), let's display a temporary message
                    // and return false since this exception should not be considered as an error.
                    Ext.toast(error.message, 2000);
                    return false;
                }
                if (error.code === -32001 && form) {
                    form.setErrors(this.toForm(error));
                } else {
                    Ext.Msg.alert(error.name + ' Error', error.message);
                }
            } else if (Ext.isString(error)) {
                Ext.Msg.alert('Error', error);
            }

            return true;
        }
    }
});
