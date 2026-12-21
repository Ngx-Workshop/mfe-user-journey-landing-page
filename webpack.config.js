const {
  share,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'ngx-landing-page-mfe',
  filename: 'remoteEntry.js',

  exposes: {
    './Component': './src/app/app.ts',
  },

  shared: {
    '@angular/core': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.1.0',
    },
    '@angular/common': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.1.0',
    },
    '@angular/router': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.1.0',
    },
    '@angular/forms': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.1.0',
    },
    '@angular/common/http': {
      requiredVersion: '21.1.0',
      singleton: true,
      strictVersion: true,
    },

    // Share secondary entry points so remotes use the shell's Material tokens.
    ...share({
      '@angular/cdk': {
        singleton: true,
        strictVersion: true,
        requiredVersion: '21.1.0',
        includeSecondaries: true,
      },
      '@angular/material': {
        singleton: true,
        strictVersion: true,
        requiredVersion: '21.1.0',
        includeSecondaries: true,
      },
    }),
    '@tmdjr/ngx-theme-picker': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.0.6',
    },
    '@tmdjr/ngx-workshop-design-system': {
      singleton: true,
      strictVersion: true,
      requiredVersion: '21.0.13',
    },
    rxjs: {
      singleton: true,
      strictVersion: true,
      requiredVersion: '7.8.2',
    },
    tslib: {
      singleton: true,
      strictVersion: true,
      requiredVersion: '2.8.1',
    },
  },
});
