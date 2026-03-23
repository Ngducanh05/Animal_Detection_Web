import time
from contextlib import contextmanager


@contextmanager
def time_block():
    start = time.perf_counter()
    context = {}
    try:
        yield context
    finally:
        end = time.perf_counter()
        context["elapsed_ms"] = round((end - start) * 1000, 2)