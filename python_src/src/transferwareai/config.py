from dynaconf import Dynaconf
import os

# Attempt to load a settings file *relative to the entrypoint python module*
settings = Dynaconf(
    envvar_prefix="TRANSFERWARE",
    settings_files=['settings.toml'],
)

# Allow overriding update_cache via env var TRANSFERWARE_UPDATE_CACHE
if os.getenv("TRANSFERWARE_UPDATE_CACHE") is not None:
    try:
        settings.update_cache = os.getenv("TRANSFERWARE_UPDATE_CACHE").lower() in ("1", "true", "yes")
    except Exception:
        pass
