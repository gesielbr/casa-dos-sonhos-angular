import {
  mergeApplicationConfig,
  ApplicationConfig,
  ApplicationRef,
} from "@angular/core";
import {
  bootstrapApplication,
  BootstrapContext,
} from "@angular/platform-browser";
import { provideServerRendering } from "@angular/platform-server";
import { AppComponent } from "./app/app.component";
import { appConfig } from "./app/app.config";

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering()],
};

const config = mergeApplicationConfig(appConfig, serverConfig);

export default function bootstrap(
  context: BootstrapContext,
): Promise<ApplicationRef> {
  return bootstrapApplication(AppComponent, config, context);
}
